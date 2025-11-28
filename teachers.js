const express = require('express');
const router = express.Router();
const db = require('../models/db');

// List teachers
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM teachers ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create teacher
router.post('/', async (req, res) => {
  try {
    const { name, gender, phone, email, subject, hire_date, salary } = req.body;
    const [result] = await db.query(
      'INSERT INTO teachers (name, gender, phone, email, subject, hire_date, salary) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, gender || null, phone || null, email || null, subject || null, hire_date || null, salary || null]
    );
    res.json({ id: result.insertId, name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
