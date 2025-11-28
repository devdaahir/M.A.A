const express = require('express');
const router = express.Router();
const db = require('../models/db');

// Get all students
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM students ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create student
router.post('/', async (req, res) => {
  try {
    const { name, class: klass, roll_no, gender, birth_date, parent_phone, address } = req.body;
    const [result] = await db.query(
      'INSERT INTO students (name, class, gender, birth_date, parent_phone, address) VALUES (?, ?, ?, ?, ?, ?)',
      [name, klass, gender || null, birth_date || null, parent_phone || null, address || null]
    );
    res.json({ id: result.insertId, name, class: klass });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
