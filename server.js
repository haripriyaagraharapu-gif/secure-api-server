const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();

// Enable CORS
app.use(cors());

// Configure Rate Limiting
const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: 'Too many requests, please try again later.'
});

// Apply limiter
app.use(limiter);

// Create route
app.get('/home', (req, res) => {
    res.send('Welcome to Secure API Server');
});

// Start server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});