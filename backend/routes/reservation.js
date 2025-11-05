const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Create a reservation
router.post('/', (req, res) => {
  const { restaurant_id, customer_name, date, time, no_of_people } = req.body;

  if (!restaurant_id || !customer_name || !date || !time || !no_of_people) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const sql = `
    INSERT INTO reservations (restaurant_id, customer_name, date, time, no_of_people)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [restaurant_id, customer_name, date, time, no_of_people], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Reservation created successfully', reservationId: result.insertId });
  });
});

// Optional: Get all reservations (if you need)
router.get('/', (req, res) => {
  const sql = `
    SELECT r.*, res.name as restaurant_name
    FROM reservations r
    JOIN restaurants res ON r.restaurant_id = res.id
    ORDER BY r.date, r.time
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

module.exports = router;
