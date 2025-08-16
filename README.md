# URL Shortener

A simple URL shortener service built with Node.js, Express, and vanilla JavaScript.

## Features
- Shorten long URLs
- Redirect to original URLs
- Copy shortened URLs
- Responsive design
- In-memory storage

## Quick Start

```bash
npm install
node server.js
```

Visit `http://localhost:8080`

## API Endpoints
- `POST /api/url/shorten` - Create short URL
- `GET /:code` - Redirect to original URL

## Tech Stack
- Node.js
- Express.js
- HTML/CSS/JavaScript
- ShortID for URL generation