const express = require('express');
const router = express.Router();
const db = require('../models/db');

// Create exam
router.post('/', async (req, res) => {
  try {
    const { exam_name, class: klass, subject, exam_date } = req.body;
    const [result] = await db.query('INSERT INTO exams (exam_name, class, subject, exam_date) VALUES (?, ?, ?, ?)', [exam_name, klass, subject, exam_date]);
    res.json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add result
router.post('/result', async (req, res) => {
  try {
    const { student_id, exam_id, marks, grade } = req.body;
    const [result] = await db.query('INSERT INTO results (student_id, exam_id, marks, grade) VALUES (?, ?, ?, ?)', [student_id, exam_id, marks, grade]);
    res.json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
