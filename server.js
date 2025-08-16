const express = require('express');
const path = require('path');
const shortid = require('shortid');
const validUrl = require('valid-url');

const app = express();
const urls = new Map();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/url/shorten', (req, res) => {
  const { longUrl } = req.body;
  const baseUrl = 'https://short.ly'; // Change this to your domain

  if (!validUrl.isUri(longUrl)) {
    return res.status(400).json('Invalid URL');
  }

  for (let [code, data] of urls) {
    if (data.longUrl === longUrl) {
      return res.json(data);
    }
  }

  const urlCode = shortid.generate();
  const shortUrl = `${baseUrl}/${urlCode}`;
  
  const urlData = { longUrl, shortUrl, urlCode, date: new Date() };
  urls.set(urlCode, urlData);
  res.json(urlData);
});

app.get('/:code', (req, res) => {
  const urlData = urls.get(req.params.code);
  if (urlData) {
    return res.redirect(urlData.longUrl);
  }
  res.status(404).json('URL not found');
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.listen(8080, () => {
  console.log('Server running on http://localhost:8080');
});