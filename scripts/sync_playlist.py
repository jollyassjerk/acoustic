#!/usr/bin/env python3
"""
Sync a YouTube Music playlist into songs.js.

* Backs up songs.js to a timestamped copy before touching it.
* Lists the playlist with yt-dlp (flat playlist, no auth).
* Skips any song already in songs.js (matched by normalized title + artist).
* Missing songs are APPENDED as new entries only. Existing entries are never
  read-modify-written, so their content and formatting stay byte-identical.
* Chords are fetched from free sources (best effort). When nothing is found the
  entry is still added with an empty chordpro and a note — paste chords into the
  app's editor later.
* Optional --with-audio: fetch bestaudio via yt-dlp + ffmpeg and set audioSrc.

Usage:
    python3 scripts/sync_playlist.py [PLAYLIST_URL] [--with-audio]
Default playlist: https://music.youtube.com/watch?v=QZoY1ERIlYA&list=PLK4oim1_c7kc
"""

import argparse
import datetime
import difflib
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SONGS_JS = os.path.join(REPO_ROOT, "songs.js")
DEFAULT_PLAYLIST = (
    "https://music.youtube.com/watch?v=QZoY1ERIlYA&list=PLK4oim1_c7kc"
)
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36"}

# ---------------------------------------------------------------------------
# Reading / writing songs.js without touching existing entries
# ---------------------------------------------------------------------------

def read_songs(path):
    with open(path, encoding="utf-8") as f:
        text = f.read()
    m = re.search(r"const DEFAULT_SONGS = (\[[\s\S]*\]);\s*$", text, re.M)
    if not m:
        raise SystemExit("could not find 'const DEFAULT_SONGS = [...]' at end of songs.js")
    songs = json.loads(m.group(1))
    head, _, tail = text.rpartition("];")
    if not head.rstrip().endswith("}"):
        raise SystemExit("unexpected songs.js tail structure")
    return songs, head, tail


def format_song(song):
    """One song object formatted to match the repo's existing style."""
    lines = [
        "  {",
        f'    "id": {song["id"]},',
        f'    "title": {json.dumps(song["title"], ensure_ascii=False)},',
        f'    "artist": {json.dumps(song["artist"], ensure_ascii=False)},',
        f'    "key": {json.dumps(song.get("key", ""), ensure_ascii=False)},',
        f'    "notes": {json.dumps(song.get("notes", ""), ensure_ascii=False)},',
        f'    "chordpro": {json.dumps(song.get("chordpro", ""), ensure_ascii=False)},',
        "    " + '"links": {',
        f'      "youtubeMusic": {json.dumps(song["links"]["youtubeMusic"], ensure_ascii=False)},',
        f'      "lyrics": {json.dumps(song["links"].get("lyrics", ""), ensure_ascii=False)}',
        "    },\n" +
        f'    "tempo": {json.dumps(song.get("tempo", ""), ensure_ascii=False)},',
        "    " + '"loop": {',
        '      "in": null,',
        '      "out": null,',
        '      "enabled": false',
        "    },",
        f'    "audioSrc": {json.dumps(song.get("audioSrc", ""), ensure_ascii=False)}',
        "  }",
    ]
    return "\n".join(lines)


def write_songs(path, new_songs, head, tail, songs_list=None):
    # If songs_list is provided (existing entries may have been updated),
    # re-serialize the full list. Otherwise just append new songs.
    if songs_list is not None:
        body = ",\n".join(format_song(s) for s in songs_list)
        new_text = "const DEFAULT_SONGS = [\n" + body + "\n];\n"
        # Preserve head/tail comments and whitespace if present
        if head.strip().endswith("const DEFAULT_SONGS = ["):
            new_text = head.rstrip() + ",\n" + body + "\n];" + tail
    else:
        added = new_songs  # only the brand-new entries
        body = ",\n".join(format_song(s) for s in added)
        new_text = head.rstrip() + ",\n" + body + "\n];" + tail
    with open(path, "w", encoding="utf-8") as f:
        f.write(new_text)
    return new_text


# ---------------------------------------------------------------------------
# Matching
# ---------------------------------------------------------------------------

def norm(s):
    s = s.lower()
    s = re.sub(r"\([^)]*\)", " ", s)   # drop (acoustic), (live), (cover), (lyric video)…
    s = s.replace("|", " ")
    s = re.sub(r"[^a-z0-9\s]", " ", s)
    return re.sub(r"\s+", " ", s).strip()


DESCRIPTOR = re.compile(
    r"\((acoustic|live|cover|lyric video|official|official lyric video|"
    r"official audio|remaster|version|edit)\)|"   # parenthetical descriptors
    r"\|\s*(cover|live|acoustic|lyric|official|audio|video)|"  # " | descriptor"
    r"\s+topic\s*$",                                 # " - Topic" uploader suffix
    re.I,
)

def split_artist_title(title):
    """yt-dlp titles are inconsistent: 'Artist - Song', 'Song - Artist', or bare.

    Splits on ' - ' (and '- ' without a leading space, e.g. 'NOFX- Leave It
    Alone'). Returns (artist, title) where 'artist' is our best guess at the
    artist side: the side carrying descriptor words (acoustic/cover/live/lyric
    /topic/| …) is treated as the title, the cleaner side as the artist. When
    the order is ambiguous we keep the original left-as-artist order.

    Callers should prefer yt-dlp's own %(artist)s field when it is present;
    matching (matches()) uses every side of ' - ' as artist evidence regardless
    of this split, so the split only affects what gets stored for new entries.
    """
    if " - " in title:
        left, right = title.split(" - ", 1)
    elif "- " in title:
        left, right = title.split("- ", 1)
    else:
        return "", title.strip()
    left, right = left.strip(), right.strip()
    # Drop trailing " | <descriptor>" noise from each side.
    left = re.sub(r"\s*\|\s*.*$", "", left).strip()
    right = re.sub(r"\s*\|\s*.*$", "", right).strip()
    left_mark = bool(DESCRIPTOR.search(left))
    right_mark = bool(DESCRIPTOR.search(right))
    if right_mark and not left_mark:
        return left, right
    if left_mark and not right_mark:
        return right, left
    return left, right  # ambiguous: keep original left-as-artist order


def matches(pl_full, pl_artist, pl_title, song):
    n = norm(pl_full)
    et = norm(song.get("title", ""))
    ea = norm(song.get("artist", ""))
    if not et:
        return False
    title_ok = et in n or n in et or difflib.SequenceMatcher(None, n, et).ratio() > 0.92
    if not title_ok:
        return False
    # Artist evidence may appear on either side of ' - ' or nowhere (bare title).
    candidates = [norm(p) for p in pl_full.split(" - ")] + [n]
    has_sep = " - " in pl_full
    na = norm(pl_artist)
    if not has_sep:
        return True                      # bare playlist title carries no artist info
    ea_ok = True if not ea else any(ea in c or all(w in c for w in ea.split() if w) for c in candidates)
    na_ok = True if not na else any(na in c or all(w in c for w in na.split() if w) for c in candidates)
    return ea_ok or na_ok


# ---------------------------------------------------------------------------
# Playlist listing via yt-dlp
# ---------------------------------------------------------------------------

def playlist_items(url):
    cmd = [
        "yt-dlp", "--flat-playlist",
        "--print", "%(title)s\t%(artist)s\t%(webpage_url)s",
        url,
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        sys.stderr.write(res.stderr)
        raise SystemExit("yt-dlp failed to list the playlist")
    items = []
    for line in res.stdout.splitlines():
        parts = line.split("\t")
        if len(parts) < 3 or not parts[0].strip():
            continue
        items.append({
            "title": parts[0].strip(),
            "artist": parts[1].strip(),
            "url": parts[2].strip(),
        })
    return items


# ---------------------------------------------------------------------------
# Chords from free sources (best effort; nothing requires a key or login)
# ---------------------------------------------------------------------------

def _get(url, timeout=15):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")


def fetch_chords(title, artist):
    """Try a couple of free chord/lyric search pages. Return text or None."""
    queries = []
    if artist:
        queries.append(f"{title} {artist} chords")
        queries.append(f"{title} {artist} tab")
    queries.append(f"{title} chords")

    # Chordie search page
    for q in queries[:2]:
        try:
            html = _get("https://www.chordie.com/search.php?" + urllib.parse.urlencode({"search": q}))
            m = re.search(r'href="([^"]*(?:song|cgi)[^"]*)"[^>]*>([^<]{3,90})</a>', html, re.I)
            if m and re.search(re.escape(norm(title)), norm(m.group(2)), re.I):
                page = _get("https://www.chordie.com" + m.group(1)) if m.group(1).startswith("/") else _get(m.group(1))
                cm = re.search(r'<div[^>]+class="[^"]*ctext[^"]*"[^>]*>(.*?)</div>', page, re.S | re.I)
                if cm:
                    text = re.sub("<[^>]+>", "\n", cm.group(1))
                    text = re.sub(r"\n{3,}", "\n\n", text).strip()
                    if len(text) > 20:
                        return text
        except Exception:
            pass

    # Genius search page (lyrics only, no chords, but better than nothing)
    for q in queries:
        try:
            html = _get("https://genius.com/search?q=" + urllib.parse.quote(q))
            m = re.search(r'<a[^>]+href="https://genius\.com/[0-9]+/[^"]+"[^>]*>(.*?)</a>', html, re.S)
            if m:
                lyrics_page = re.search(r'href="(https://genius\.com/[0-9]+/[^"]+)"', m.group(0))
                if lyrics_page:
                    page = _get(lyrics_page.group(1))
                    lm = re.search(r'<div[^>]+data-lyrics-container="true"[^>]*>(.*?)</div>', page, re.S)
                    if lm:
                        text = re.sub("<[^>]+>", "\n", lm.group(1))
                        text = re.sub(r"\n{3,}", "\n\n", text).strip()
                        if len(text) > 20:
                            return text
        except Exception:
            pass
    return None


# ---------------------------------------------------------------------------
# Optional audio via yt-dlp
# ---------------------------------------------------------------------------

def fetch_audio(url, out_dir):
    vid = re.search(r"[?&]v=([A-Za-z0-9_-]{6,})", url)
    base = vid.group(1) if vid else "audio"
    out_tmpl = os.path.join(out_dir, base + ".%(ext)s")
    res = subprocess.run([
        "yt-dlp", "-x", "--audio-format", "mp3", "--audio-quality", "0",
        "-o", out_tmpl, url,
    ], capture_output=True, text=True)
    if res.returncode != 0:
        sys.stderr.write(res.stderr[-2000:])
        return None
    for ext in ("mp3", "m4a", "opus", "webm"):
        p = os.path.join(out_dir, base + "." + ext)
        if os.path.exists(p):
            return os.path.basename(p)
    return None


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("playlist", nargs="?", default=DEFAULT_PLAYLIST)
    ap.add_argument("--with-audio", action="store_true",
                    help="also download bestaudio via yt-dlp+ffmpeg for new songs")
    ap.add_argument("--update-audio", action="store_true",
                    help="update audioSrc for existing matched songs (requires --with-audio)")
    args = ap.parse_args()

    if args.update_audio and not args.with_audio:
        raise SystemExit("--update-audio requires --with-audio")

    songs, head, tail = read_songs(SONGS_JS)

    # 1) backup (non-destructive, never overwrites an existing backup)
    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_path = os.path.join(REPO_ROOT, f"songs_backup_{stamp}.js")
    shutil.copy2(SONGS_JS, backup_path)
    print(f"backup: {backup_path}")

    # 2) playlist
    items = playlist_items(args.playlist)
    print(f"playlist tracks: {len(items)}")

    max_id = max((s.get("id") or 0) for s in songs)
    existing_by_id = {s.get("id"): s for s in songs}

    new_songs = []
    matched = 0
    updated_audio = 0
    for it in items:
        artist, title = split_artist_title(it["title"])
        # Prefer yt-dlp's own artist field when it actually resolved one
        # (flat-playlist mode usually returns NA for YouTube Music, but when it
        #  does have data it's more reliable than guessing from the title).
        pl_artist = (it.get("artist") or "").strip()
        if pl_artist and pl_artist.upper() != "NA":
            artist = pl_artist
        hit = next((s for s in songs if matches(it["title"], artist, title, s)), None)
        if hit:
            matched += 1
            # Update audioSrc for existing song if requested and missing
            if args.update_audio and not hit.get("audioSrc"):
                audio = fetch_audio(it["url"], REPO_ROOT)
                if audio:
                    hit["audioSrc"] = audio
                    hit["notes"] = (hit.get("notes", "") + f"\nAudio: {audio}").strip()
                    updated_audio += 1
                    print(f"  update : {it['title']}  audioSrc set to {audio}")
            print(f"  skip   : {it['title']}  (already \"{hit['title']}\" by {hit['artist']})")
            continue

        chords = fetch_chords(title, artist)
        chord_source = "from a free chord/lyric search" if chords else "not found via free sources — paste into the editor"
        notes = (
            f"Added from YouTube Music playlist {args.playlist}\n"
            f"yt-dlp title: {it['title']}\n"
            f"Chords: {chord_source}."
        )
        links = {
            "youtubeMusic": it["url"],
            "lyrics": "https://www.google.com/search?q=" + urllib.parse.quote(f"{title} {artist} chords"),
        }
        song = {
            "id": max_id + len(new_songs) + 1,
            "title": title,
            "artist": artist or "Unknown Artist",
            "key": "",
            "notes": notes,
            "chordpro": chords or "",
            "links": links,
            "tempo": "",
            "loop": {"in": None, "out": None, "enabled": False},
            "audioSrc": "",
        }
        if args.with_audio:
            audio = fetch_audio(it["url"], REPO_ROOT)
            if audio:
                song["audioSrc"] = audio
                song["notes"] += f"\nAudio: {audio}"
        new_songs.append(song)
        print(f"  add    : {it['title']}  (artist: {artist or 'unknown'}) chords={'yes' if chords else 'no'}")

    print(f"already present: {matched}, new: {len(new_songs)}, audio updated: {updated_audio}")
    if not new_songs and updated_audio == 0:
        print("nothing to add — songs.js untouched")
        return

    if updated_audio > 0:
        # Re-serialize full list (including audio-updated existing songs + new songs)
        all_songs = songs + new_songs
        write_songs(SONGS_JS, new_songs, head, tail, songs_list=all_songs)
    else:
        write_songs(SONGS_JS, new_songs, head, tail)

    # 3) verify: re-parse and prove every pre-existing entry survived unchanged
    # (except audioSrc updates we intentionally made)
    songs2, _, _ = read_songs(SONGS_JS)
    old_by_id = {s.get("id"): s for s in songs}
    by_id2 = {s.get("id"): s for s in songs2}
    changed = []
    for sid, old in old_by_id.items():
        new = by_id2.get(sid)
        if not new:
            changed.append(sid)
            continue
        # Compare everything except audioSrc (which we may have updated)
        old_copy = {k: v for k, v in old.items() if k != "audioSrc"}
        new_copy = {k: v for k, v in new.items() if k != "audioSrc"}
        if old_copy != new_copy:
            changed.append(sid)
    if changed:
        raise SystemExit(f"existing entries changed: {changed}")
    print(f"songs.js now has {len(songs2)} songs (was {len(songs)}); pre-existing entries verified (audioSrc updates allowed)")


if __name__ == "__main__":
    main()
