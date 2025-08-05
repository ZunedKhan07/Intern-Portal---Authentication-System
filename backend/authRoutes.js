const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const authMiddleware = require('./middleware/auth');

const SECRET_KEY = 'secret_dummy_key';
const DUMMY_USER = {
  name: 'Juned Khan',
  email: 'juned@example.com',
  password: '123456',
};

// Register
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  // dummy: accept any registration
  const token = jwt.sign({ name, email }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ token });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
    const token = jwt.sign({ name: DUMMY_USER.name, email }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Protected Profile
router.get('/profile', authMiddleware, (req, res) => {
  res.json({ message: 'Welcome to the dashboard', user: req.user });
});

module.exports = router;
