/*
  Run this script after you import the SQL schema and set .env values:
    node scripts/createAdmin.js

  It will hash the password and insert a default admin user.
*/
const bcrypt = require('bcrypt');
const db = require('../models/db');
require('dotenv').config();

async function createAdmin() {
  try {
    const name = 'Main Admin';
    const email = 'admin@maa.com';
    const plain = 'Admin@123';
    const role = 'admin';
    const hash = await bcrypt.hash(plain, 10);
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length) {
      console.log('Admin already exists.');
      process.exit(0);
    }
    const [result] = await db.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [name, email, hash, role]);
    console.log('Admin created with id', result.insertId, 'email:', email, 'password:', plain);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
createAdmin();
