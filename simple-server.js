const express = require('express');
const path = require('path');
const shortid = require('shortid');
const validUrl = require('valid-url');

const app = express();
const urls = new Map(); // In-memory storage

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Shorten URL endpoint
app.post('/api/url/shorten', (req, res) => {
  const { longUrl } = req.body;
  const baseUrl = 'http://localhost:3000';

  if (!validUrl.isUri(longUrl)) {
    return res.status(400).json('Invalid URL');
  }

  // Check if URL already exists
  for (let [code, data] of urls) {
    if (data.longUrl === longUrl) {
      return res.json(data);
    }
  }

  const urlCode = shortid.generate();
  const shortUrl = `${baseUrl}/${urlCode}`;
  
  const urlData = {
    longUrl,
    shortUrl,
    urlCode,
    date: new Date()
  };

  urls.set(urlCode, urlData);
  res.json(urlData);
});

// Redirect endpoint
app.get('/:code', (req, res) => {
  const urlData = urls.get(req.params.code);
  
  if (urlData) {
    return res.redirect(urlData.longUrl);
  } else {
    return res.status(404).json('URL not found');
  }
});

// Homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('URL Shortener is ready!');
});