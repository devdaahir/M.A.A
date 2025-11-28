const express = require('express');
const router = express.Router();
const db = require('../models/db');

// Mark attendance
router.post('/mark', async (req, res) => {
  try {
    const { student_id, class: klass, date, status, teacher_id } = req.body;
    const [result] = await db.query(
      'INSERT INTO attendance (student_id, class, date, status, teacher_id) VALUES (?, ?, ?, ?, ?)',
      [student_id, klass, date, status, teacher_id || null]
    );
    res.json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get attendance by class and date
router.get('/', async (req, res) => {
  try {
    const { class: klass, date } = req.query;
    const [rows] = await db.query('SELECT a.*, s.name as student_name FROM attendance a LEFT JOIN students s ON a.student_id = s.id WHERE a.class = ? AND a.date = ? ORDER BY a.id', [klass, date]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
