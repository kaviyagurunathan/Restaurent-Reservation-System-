require('dotenv').config();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const SECRET_KEY = process.env.SECRET_KEY;



exports.signup = async (req, res) => {
  const { name, age, email, password } = req.body;

  // Basic field presence check
  if (!name || !age || !email || !password) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  // Name validation
  if (name.length < 3) {
    return res.status(400).json({ message: 'Name must be at least 3 characters.' });
  }

  // Age validation
  if (age < 18 || age > 100) {
    return res.status(400).json({ message: 'Age must be between 18 and 100.' });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format.' });
  }

  // Password validation
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters.' });
  }

  // Check if email already exists
  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error.' });

    if (results.length) {
      return res.status(400).json({ message: 'Email already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    db.query(
      'INSERT INTO users (name, age, email, password) VALUES (?, ?, ?, ?)',
      [name, age, email, hashedPassword],
      (err) => {
        if (err) return res.status(500).json({ message: 'Signup failed.' });
const token = jwt.sign({ email, name }, SECRET_KEY, { expiresIn: '1h' });
res.status(201).json({ message: 'Signup successful!', token });
      }
    );
  });
};

// Login Controller
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: 'Both fields are required.' });

  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
    if (!results.length)
      return res.status(401).json({ message: 'Invalid email or password.' });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ message: 'Invalid email or password.' });

   const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, SECRET_KEY, { expiresIn: '1h' });

res.status(200).json({
  message: 'Login successful!',
  token
});

  });
};
