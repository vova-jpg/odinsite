const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

// This is a placeholder for a more secure password storage.
// In a real application, use environment variables and hashed passwords.
const PORTAL_PASSWORD = 'AMDA';

app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

// Route for the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route for the portal login page
app.get('/portal', (req, res) => {
    res.sendFile(path.join(__dirname, 'portal.html'));
});

// Handle the login attempt
app.post('/login', (req, res) => {
    const { password } = req.body;
    if (password === PORTAL_PASSWORD) {
        res.sendFile(path.join(__dirname, 'client-dashboard.html'));
    } else {
        res.status(401).send('Unauthorized');
    }
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
