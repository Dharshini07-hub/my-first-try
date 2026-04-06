const express = require('express');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');

const app = express();
app.use(bodyParser.json());

// In-memory "database" (just an array for demo purposes)
let users = [];

// Registration route
app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Store user data in memory
    users.push({ username, email, password: hashedPassword });

    res.send('User registered successfully!');
});

// Login route
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // Find user by email
    const user = users.find(u => u.email === email);
    if (!user) {
        return res.status(400).send('User not found');
    }

    // Compare entered password with stored hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
        res.send('Login successful!');
    } else {
        res.status(401).send('Invalid credentials');
    }
});

// Start server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});