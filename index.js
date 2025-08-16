const express = require('express');
const path = require('path');
const connectDB = require('./config/db');

const app = express();

// Connect to database
connectDB();

app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Define Routes
app.use('/api/url', require('./routes/url'));
app.use('/', require('./routes/index'));

const PORT = 3000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
