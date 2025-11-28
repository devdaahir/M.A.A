const express = require('express');
const router = express.Router();
const db = require('../models/db');

// Create fee record
router.post('/', async (req, res) => {
  try {
    const { student_id, amount, due_date } = req.body;
    const [result] = await db.query('INSERT INTO fees (student_id, amount, due_date) VALUES (?, ?, ?)', [student_id, amount, due_date]);
    res.json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Mark paid
router.post('/pay', async (req, res) => {
  try {
    const { id } = req.body;
    await db.query('UPDATE fees SET status = ? WHERE id = ?', ['paid', id]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
