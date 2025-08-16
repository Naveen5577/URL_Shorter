# URL Shortener Setup Guide

## Prerequisites
- Node.js installed
- MongoDB installed and running

## Quick Setup

1. Install dependencies:
```bash
npm install
```

2. Start MongoDB (if not running):
```bash
mongod
```

3. Start the application:
```bash
npm start
```

4. Open your browser and go to: `http://localhost:5000`

## Configuration
- Edit `config/default.json` to change MongoDB URI or base URL
- For production, create `config/production.json`

## Features
- ✅ Shorten long URLs
- ✅ Redirect to original URLs
- ✅ Copy shortened URLs
- ✅ Responsive design
- ✅ Error handling