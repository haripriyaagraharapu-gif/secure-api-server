const express = require('express');

const app = express();

// Product API Route
app.get('/products', (req, res) => {
    res.json([
        "Laptop",
        "Mobile",
        "Smart Watch",
        "Headphones"
    ]);
});

// Start server on port 3001
app.listen(3001, () => {
    console.log('Product Service is running on port 3001');
});