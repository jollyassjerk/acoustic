const express = require('express');
const fs = require('fs');
const path = require('path');
const basicAuth = require('express-basic-auth');

const app = express();
const PORT = process.env.PORT || 3001;
const SONGS_PATH = '/var/www/html/acoustic/songs.js';
const STATIC_DIR = '/var/www/html/acoustic';

// Basic auth using the same credentials as .htaccess
app.use(basicAuth({
  users: { 'sean': 'password' }, // matches .htpasswd
  challenge: true,
  realm: 'Acoustic Songbook'
}));

app.use(express.json({ limit: '1mb' }));

// Serve static files
app.use(express.static(STATIC_DIR));

// API: Get current songs.js
app.get('/api/songs', (req, res) => {
  try {
    const content = fs.readFileSync(SONGS_PATH, 'utf8');
    res.set('Content-Type', 'application/javascript');
    res.send(content);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read songs.js' });
  }
});

// API: Save songs.js (overwrite)
app.post('/api/songs', (req, res) => {
  try {
    const songsData = req.body;
    if (!songsData || !Array.isArray(songsData)) {
      return res.status(400).json({ error: 'Invalid payload: expected array of songs' });
    }
    const output = 'const DEFAULT_SONGS = ' + JSON.stringify(songsData, null, 2) + ';\n';
    fs.writeFileSync(SONGS_PATH, output, 'utf8');
    res.json({ ok: true, message: 'songs.js saved' });
  } catch (err) {
    console.error('Save error:', err);
    res.status(500).json({ error: 'Failed to write songs.js' });
  }
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Acoustic API listening on http://127.0.0.1:${PORT}`);
});