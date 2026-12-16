const DEFAULT_SONGS = [
  {
    "id": 1,
    "title": "Skeleton Crew (Acoustic)",
    "artist": "ENIAC (Corey Pellerin)",
    "key": "Em",
    "notes": "No published chart exists. Open Em with Am/C/D color — learn by ear from the band's Bandcamp stream.",
    "chordpro": [
      "{section: Verse}",
      "[Em] I watch the [C]skeleton [D]crew go [Em]down",
      "{section: Chorus}",
      "[C] They sail on [D]through, [Em]sailing on",
      "{section: Outro}",
      "[Em] ..."
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=ENIAC%20%28Corey%20Pellerin%29%20Skeleton%20Crew%20%28Acoustic%29",
      "lyrics": "https://genius.com/search?q=ENIAC+Skeleton+Crew+lyrics"
    }
  },
  {
    "id": 2,
    "title": "Sorrow (Live Acoustic)",
    "artist": "Bad Religion (Greg Graffin)",
    "key": "Em",
    "notes": "Greg's live acoustic take: Em–C–D–G, capo 2 optional. Verse and chorus both ride that four-chord loop.",
    "chordpro": [
      "{section: Intro}",      
      "Em C D G",
      "Let me take you to the hurting ground",
      "",
      "C G D",
      "Where all good men are trampled down",
      "",
      "G C D Em",
      "Just to settle a bet that could not be won",
      "",
      "C D G",
      "Between a prideful father and his son",
      "",
      "Em C D G",
      "Will you guide me now, for I can't see",
      "",
      "C G D",
      "A reason for the suffering and this long misery",
      "",
      "G C D Em",
      "What if every living soul could be upright and strong",
      "",
      "C D G",
      "Well, then I do imagine...",
      "",
      "{section: Chorus}",
      "Em C G",
      "There will be sorrow",
      "",
      "Em C G",
      "Yeah there will be sorrow",
      "",
      "Em C G Em D G",
      "And there will be sorrow, no more"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Bad%20Religion%20%28Greg%20Graffin%29%20Sorrow%20%28Live%20Acoustic%29",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/bad-religion/sorrow-chords-860214"
    }
  },
  {
    "id": 3,
    "title": "...And We Thought Nation-States Were a Bad Idea",
    "artist": "Propagandhi",
    "key": "G",
    "notes": "Capo 3, G/D/Em/C(Am) shapes sound ~Bb. Fast political punk — keep the strum stiff.",
    "chordpro": [
      "{section: Intro}",
      "[G]  [D]  [Em]  [C]",
      "{section: Verse}",
      "[G] Publicly [D]subsidized [Em] [C]",
      "[G] Privately [D]profitable [Em] [C]",
      "{section: Chorus}",
      "[C] And I'm just a [Em]kid [D]",
      "[G] What a stupid [C]world [G]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Propagandhi%20...And%20We%20Thought%20Nation-States%20Were%20a%20Bad%20Idea",
      "lyrics": "https://acoustic-tabs.com/band/Propagandhi"
    }
  },
  {
    "id": 4,
    "title": "Don't Tell the Boys",
    "artist": "Petey",
    "key": "C (capo 1)",
    "notes": "Capo 1, C Fmaj7 Am G throughout. One chord per bar, palm-muted verses, open up on the chorus.",
    "chordpro": [
      "{section: Intro}",
      "[C]  [Fmaj7]  [Am]  [Fmaj7]",
      "{section: Verse}",
      "[C] Don't tell the [Fmaj7]boys you've been [Am]crying [Fmaj7]",
      "[C] Sharing season for the [Fmaj7]feelings in our [C]hearts",
      "{section: Chorus}",
      "[C] Don't tell the [Fmaj7]boys [Am] [Fmaj7]",
      "[C] Don't tell the [Fmaj7]boys"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Petey%20Don%27t%20Tell%20the%20Boys",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/petey/dont-tell-the-boys-chords-3654428"
    }
  },
  {
    "id": 5,
    "title": "Running on Fumes",
    "artist": "Good Riddance",
    "key": "E",
    "notes": "E, B, Eb, Ab, Abm — that flat-side color against E/B is the signature sound. Mid-tempo punk.",
    "chordpro": [
      "{section: Intro}",
      "[Eb]  [B]  [Abm]",
      "{section: Verse}",
      "[E] What we need [Eb]is to see [Ab] [E]",
      "[E] Secrets that they [B]keep [Eb] [Abm]",
      "{section: Chorus}",
      "[B] ... [E] ... [Db] ... [E]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Good%20Riddance%20Running%20on%20Fumes",
      "lyrics": "https://genius.com/Good-riddance-running-on-fumes-lyrics"
    }
  },
  {
    "id": 6,
    "title": "Mother Superior",
    "artist": "Good Riddance",
    "key": "A",
    "notes": "F#m D A E. Fast punk from For God and Country (1995). Standard tuning.",
    "chordpro": [
      "{section: Verse}",
      "[F#m]  [D]  [A]  [E]",
      "{section: Chorus}",
      "[A] ... [D] ... [F#m] ... [E]",
      "{section: Outro}",
      "[A] ..."
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Good%20Riddance%20Mother%20Superior",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/good-riddance/mother-superior-guitar-pro-220260"
    }
  },
  {
    "id": 7,
    "title": "Freakish",
    "artist": "Saves The Day",
    "key": "B (capo 1)",
    "notes": "Capo 1, play F#m D A E shapes (sounds B). Swaying 4/4 from Stay What You Are.",
    "chordpro": [
      "{section: Verse}",
      "[F#m] ... [D] ... [A] ... [E]",
      "{section: Pre-Chorus}",
      "[A] ... [D] ... [F#m] ... [E]",
      "{section: Chorus}",
      "[A] ... [E] ... [F#m] ... [D]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Saves%20The%20Day%20Freakish",
      "lyrics": "https://songparts.com/songs/saves-the-day/freakish"
    }
  },
  {
    "id": 8,
    "title": "This Is Not an Exit",
    "artist": "Saves The Day",
    "key": "F",
    "notes": "The recording has the jangly picked intro; capo 5 = C shapes if you want open-string chime.",
    "chordpro": [
      "{section: Intro}",
      "[F] (picked arpeggio)",
      "{section: Verse}",
      "[F] ... [Am] ... [C] ... [G]",
      "{section: Chorus}",
      "[F] Just sail [Am]belly up [G] [C]",
      "{section: Bridge}",
      "[Dm] ... [Am] ... [Bb] ... [F]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Saves%20The%20Day%20This%20Is%20Not%20an%20Exit",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/saves-the-day/this-is-not-an-exit-chords-572579"
    }
  },
  {
    "id": 9,
    "title": "Handwritten",
    "artist": "The Gaslight Anthem",
    "key": "Am",
    "notes": "Am acoustic; record cut a whole step down, F/C = 3x2311 or 332010. Americana strum.",
    "chordpro": [
      "{section: Intro}",
      "[Am]  [C]  [F]  [F/C]",
      "{section: Verse}",
      "[Am] ... [C] ... [F]",
      "{section: Chorus}",
      "[F/C] ... [C] ... [G] ... [Am]",
      "{section: Bridge}",
      "[Am] ... [F] ... [C] ... [G]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=The%20Gaslight%20Anthem%20Handwritten",
      "lyrics": "https://genius.com/search?q=The+Gaslight+Anthem+Handwritten+lyrics"
    }
  },
  {
    "id": 10,
    "title": "Leave It Alone",
    "artist": "NOFX",
    "key": "F",
    "notes": "F A Dm C Bb (+Fm, E, Am borrowed). Up-tempo skate punk from Wolves in Wolves' Clothing.",
    "chordpro": [
      "{section: Intro}",
      "[F]  [A]  [Dm]  [C]  [Bb]  [C]",
      "{section: Verse}",
      "[F] ... [A] ... [Dm] ... [C] ... [Bb] ... [C]",
      "{section: Hook}",
      "[F]  [Fm]  [C]  [E]",
      "{section: Outro}",
      "[F] ..."
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=NOFX%20Leave%20It%20Alone",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/nofx/leave-it-alone-chords-347805"
    }
  },
  {
    "id": 11,
    "title": "Light Up Ahead",
    "artist": "Further Seems Forever",
    "key": "E",
    "notes": "Drop D on record; acoustic in E works fine. Soaring emo from Hide Nothing.",
    "chordpro": [
      "{section: Intro}",
      "[E]  [B]  [C#m]  [A]",
      "{section: Verse}",
      "[E] ... [B] ... [C#m] ... [A]",
      "{section: Chorus}",
      "[E] ... [B] ... [C#m] ... [A]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Further%20Seems%20Forever%20Light%20Up%20Ahead",
      "lyrics": "https://cifraclub.com/further-seems-forever/light-up-ahead"
    }
  },
  {
    "id": 12,
    "title": "Nothing's Really True",
    "artist": "Statues on Fire",
    "key": "Am",
    "notes": "UNVERIFIED — no published chart exists. Learn from the record; Am/F/C/G is a safe placeholder.",
    "chordpro": [
      "{section: Verse}",
      "[Am] ... [F] ... [C] ... [G]",
      "{section: Chorus}",
      "[F] ... [C] ... [G] ... [Am]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Statues%20on%20Fire%20Nothing%27s%20Really%20True",
      "lyrics": "https://genius.com/search?q=Statues+on+Fire+Nothing%27s+Really+True+lyrics"
    }
  },
  {
    "id": 13,
    "title": "I'm a Loner Dottie, a Rebel",
    "artist": "The Get Up Kids",
    "key": "C",
    "notes": "F G Am Em, intro x4 then F G C. Bouncy indie/emo, chunky off-beat strum.",
    "chordpro": [
      "{section: Intro}",
      "[F]  [G]  [Am]  [Em]",
      "{section: Verse}",
      "[C] ... [F] ... [C] ... [F]",
      "{section: Pre-Chorus}",
      "[G] ... [F] ... [G] ... [Am] ... [Em]",
      "{section: Chorus}",
      "[G] ... [F] ... [Am] ... [Em]  [F]",
      "[G] ... [Am] ... [C] ... [F] ... [G]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=The%20Get%20Up%20Kids%20I%27m%20a%20Loner%20Dottie%2C%20a%20Rebel",
      "lyrics": "https://genius.com/search?q=The+Get+Up+Kids+I%27m+a+Loner+Dottie+lyrics"
    }
  },
  {
    "id": 14,
    "title": "Strangled",
    "artist": "Osker",
    "key": "F#",
    "notes": "F# C# B verse; B C# F# pre-chorus; F# C# B chorus. Raw punk, power chords hard.",
    "chordpro": [
      "{section: Verse}",
      "[F#] ... [C#] ... [B]",
      "{section: Pre-Chorus}",
      "[B] ... [C#] ... [F#]",
      "{section: Chorus}",
      "[F#] ... [C#] ... [B]",
      "{section: Bridge}",
      "[B] ... [F#] ... [C#] ... [D#m]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Osker%20Strangled",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/osker/strangled-chords-3161681"
    }
  },
  {
    "id": 15,
    "title": "Can't Hardly Wait",
    "artist": "The Replacements",
    "key": "D",
    "notes": "D(F#bass) Bm D walk for verses; A Bm D / A Bm F#m for the hook. Loose garage rock.",
    "chordpro": [
      "{section: Intro riff}",
      "[D(F#)]  [Bm]  [D]",
      "{section: Verse}",
      "[D(F#)] ... [Bm] ... [D]",
      "{section: Chorus}",
      "[A] ... [Bm] ... [D]",
      "[A] ... [Bm] ... [F#m]",
      "{section: Interlude}",
      "[G]  [D]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=The%20Replacements%20Can%27t%20Hardly%20Wait",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/the-replacements/cant-hardly-wait-chords-2247457"
    }
  },
  {
    "id": 16,
    "title": "Skate or Die",
    "artist": "Teenage Bottlerocket",
    "key": "A",
    "notes": "A D E F#m. Verses hammer A5-D5-E5; chorus A E F#m D E.",
    "chordpro": [
      "{section: Intro}",
      "[A]  [D]  [E]",
      "{section: Verse}",
      "[A] ... [D] ... [E]",
      "{section: Chorus}",
      "[A] ... [E] ... [F#m] ... [D] ... [E]",
      "{section: Outro}",
      "[A] ... [D] ... [E]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Teenage%20Bottlerocket%20Skate%20or%20Die",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/teenage-bottlerocket/skate-or-die-chords-1126930"
    }
  },
  {
    "id": 17,
    "title": "The Death of John Smith",
    "artist": "NOFX",
    "key": "Am",
    "notes": "Am F C G, starts quiet and builds. Ominous punk.",
    "chordpro": [
      "{section: Verse (quiet)}",
      "[Am] ... [F] ... [C] ... [G]",
      "{section: Chorus}",
      "[Am] ... [F] ... [C] ... [G]",
      "{section: Bridge}",
      "[F] ... [C] ... [G] ... [Am]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=NOFX%20The%20Death%20of%20John%20Smith",
      "lyrics": "https://genius.com/search?q=NOFX+Death+of+John+Smith+lyrics"
    }
  },
  {
    "id": 18,
    "title": "I Must Be Hateful",
    "artist": "Lagwagon",
    "key": "F (acoustic)",
    "notes": "Joey Cape acoustic: F C Dm Bb A7. Studio (Blaze) is in B. Melodic skate punk.",
    "chordpro": [
      "{section: Intro}",
      "[F] (walkdown F-Dm-F)",
      "{section: Verse}",
      "[F] ... [Dm] ... [Bb]",
      "{section: Chorus}",
      "[F] ... [C] ... [Dm] ... [A7]  [Bb] ... [C]",
      "{section: Outro}",
      "[C] ... [F] ... [A7] ... [Bb]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Lagwagon%20I%20Must%20Be%20Hateful",
      "lyrics": "https://www.playukulele.net/en/tab/133141"
    }
  },
  {
    "id": 19,
    "title": "It's a Fact",
    "artist": "The Vandals",
    "key": "F",
    "notes": "F with a Db/F passing tone, Am, Bb. No complete chart online — treat as F-major punk.",
    "chordpro": [
      "{section: Intro}",
      "[F]",
      "{section: Verse}",
      "[F] ... [Db] ... [F] ... [Am]",
      "[Bb] ... [F]",
      "{section: Chorus}",
      "[F] ... [Bb] ... [C] ... [Am]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=The%20Vandals%20It%27s%20a%20Fact",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/the-vandals/its-a-fact-chords-3229721"
    }
  },
  {
    "id": 20,
    "title": "Green Light",
    "artist": "Punchline",
    "key": "C",
    "notes": "Intro F C G x4; verse F C G; refrain Am C F; chorus C / Dm / G / F. Pop-punk from 37 Everywhere.",
    "chordpro": [
      "{section: Intro}",
      "[F]  [C]  [G]",
      "{section: Verse}",
      "[F] ... [C] ... [G]",
      "{section: Refrain}",
      "[Am] ... [C] ... [F]",
      "{section: Chorus}",
      "[C] ... [Dm] ... [G] ... [F]",
      "[Am] ... [G] ... [F]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Punchline%20Green%20Light",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/punchline/green-light-chords-4030420"
    }
  },
  {
    "id": 21,
    "title": "State Crimes",
    "artist": "National Razor",
    "key": "C",
    "notes": "UNVERIFIED — no published chart exists. Dark punk from 2025; C/Am/F/G placeholder.",
    "chordpro": [
      "{section: Verse}",
      "[C] ... [Am] ... [F] ... [G]",
      "{section: Chorus}",
      "[C] ... [G] ... [Am] ... [F]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=National%20Razor%20State%20Crimes",
      "lyrics": "https://genius.com/search?q=National+Razor+State+Crimes+lyrics"
    }
  },
  {
    "id": 22,
    "title": "Take Cover",
    "artist": "Acceptance",
    "key": "F",
    "notes": "F G Am Em Bb. Alt-rock from Phantoms (2005). Standard tuning.",
    "chordpro": [
      "{section: Intro}",
      "[F]  [G]  [Am]  [G]",
      "{section: Verse}",
      "[F] ... [G] ... [Am] ... [Em]",
      "[F] ... [Bb]",
      "{section: Chorus}",
      "[F] ... [G] ... [Am] ... [G]",
      "[F] ... [Bb]",
      "{section: Bridge}",
      "[Bb] ... [F] ... [Em] ... [G]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Acceptance%20Take%20Cover",
      "lyrics": "https://cifraclub.com/acceptance/take-cover"
    }
  },
  {
    "id": 23,
    "title": "Minimum Wage",
    "artist": "Fenix TX",
    "key": "E",
    "notes": "E B C#m A (+D passing). Pop-punk from Fenix TX (1999).",
    "chordpro": [
      "{section: Intro}",
      "[E]  [B]",
      "{section: Verse}",
      "[E] ... [B] ... [A]",
      "{section: Pre-Chorus}",
      "[A] ... [B]",
      "{section: Chorus}",
      "[E] ... [B] ... [C#m] ... [A]",
      "{section: Outro}",
      "[E] ... [B] ... [E]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Fenix%20TX%20Minimum%20Wage",
      "lyrics": "https://genius.com/search?q=Fenix+TX+Minimum+Wage+lyrics"
    }
  },
  {
    "id": 24,
    "title": "Goodbyes On Tape",
    "artist": "Eniac",
    "key": "Am",
    "notes": "UNVERIFIED — no published chart exists (ENIAC/Eniac is the same obscure project). Am/F/C/G placeholder.",
    "chordpro": [
      "{section: Verse}",
      "[Am] ... [F] ... [C] ... [G]",
      "{section: Chorus}",
      "[Am] ... [F] ... [C] ... [G]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Eniac%20Goodbyes%20On%20Tape",
      "lyrics": "https://genius.com/search?q=Eniac+Goodbyes+on+Tape+lyrics"
    }
  },
  {
    "id": 25,
    "title": "Willing and Able",
    "artist": "Noah Kahan",
    "key": "Fm",
    "notes": "Fm Eb Db | Ab Abmaj7 Cm, 6/8 folk from The Great Divide (2026). Capo 1 + Em shapes also works.",
    "chordpro": [
      "{section: Intro}",
      "[Fm]  [Eb]  [Db]",
      "{section: Verse}",
      "[Fm] ... [Eb] ... [Db]",
      "{section: Pre-Chorus}",
      "[Eb] ... [Fm] ... [Db]",
      "{section: Chorus}",
      "[Ab] ... [Abmaj7] ... [Fm]",
      "[Cm] ... [Db]",
      "[Ab] ... [Abmaj7] ... [Fm]  [Cm]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=Noah%20Kahan%20Willing%20and%20Able",
      "lyrics": "https://genius.com/search?q=Noah+Kahan+Willing+and+Able+lyrics"
    }
  },
  {
    "id": 26,
    "title": "Come on Brain, Play That Dream Where I'm With Her",
    "artist": "For When You Can't Breathe",
    "key": "D",
    "notes": "UNVERIFIED — no guitar chart exists online. D Bm G A is a safe emo approximation.",
    "chordpro": [
      "{section: Verse}",
      "[D] ... [Bm] ... [G] ... [A]",
      "{section: Chorus}",
      "[G] ... [A] ... [Bm] ... [D]",
      "[G] ... [A] ... [D]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=For%20When%20You%20Can%27t%20Breathe%20Come%20on%20Brain%2C%20Play%20That%20Dream%20Where%20I%27m%20With%20Her",
      "lyrics": "https://letras.com/for-when-you-cant-breathe/come-on-brain-play-that-dream-where-im-with-her/"
    }
  },
  {
    "id": 27,
    "title": "A Deep Slow Panic",
    "artist": "AFI",
    "key": "G (capo 3)",
    "notes": "Capo 3, Am G Dm G shapes sound ~Bb. Slow burner from Very Proud of Ya (1996).",
    "chordpro": [
      "{section: Verse}",
      "[Am] I watched you [G]go out the [Dm]door [G]",
      "[Am] With poise I'd [G]seen before [Dm]",
      "{section: Chorus}",
      "[Am] ... [G] ... [Dm] ... [G]",
      "{section: Outro}",
      "[Am] ... [G] ... [Dm] ... [G]"
    ],
    "links": {
      "youtubeMusic": "https://music.youtube.com/search?q=AFI%20A%20Deep%20Slow%20Panic",
      "lyrics": "https://tabs.ultimate-guitar.com/tab/afi/a-deep-slow-panic-chords-1493775"
    }
  }
];
