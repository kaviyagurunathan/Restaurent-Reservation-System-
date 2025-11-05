const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get restaurants by location
router.get('/', (req, res) => {
  const { location } = req.query;

  if (location) {
    const sql = 'SELECT * FROM restaurants WHERE location = ?';
    db.query(sql, [location], (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    });
  } else {
    res.json([]); // return empty array when no location is given
  }
});

// Get all restaurants (for listing pages, admin panel etc.)
router.get('/all', (req, res) => {
  const sql = 'SELECT * FROM restaurants';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

module.exports = router;
