const express = require('express');
const router = express.Router();

// Simple user storage (in production, use database with hashing)
const users = {};
let userCounter = 1;

// Register
router.post('/register', (req, res) => {
  const { email, password, name } = req.body;

  if (users[email]) {
    return res.status(400).json({ error: 'User already exists' });
  }

  const userId = userCounter++;
  users[email] = { id: userId, email, password, name };

  res.status(201).json({
    message: 'Registration successful',
    user: { id: userId, email, name },
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = users[email];
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  res.json({
    message: 'Login successful',
    user: { id: user.id, email: user.email, name: user.name },
  });
});

module.exports = router;
