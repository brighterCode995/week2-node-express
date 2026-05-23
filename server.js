const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware for JSON parsing
app.use(express.json());

// Serve static files
app.use(express.static('public'));


// GET /
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// POST /user
app.post('/user', (req, res) => {

    const { name, email } = req.body;

    // Error handling
    if (!name || !email) {
        return res.status(400).json({
            error: 'Name and email are required'
        });
    }

    res.json({
        message: `Hello, ${name}!`
    });
});


// GET /user/:id
app.get('/user/:id', (req, res) => {

    const userId = req.params.id;

    res.send(`User ${userId} profile`);
});


// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});