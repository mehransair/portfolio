// Run: cd backend && npm init -y && npm i express mysql2 cors && node server.js
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, '..'))); // also serves the site at http://localhost:3000

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',   // set your MySQL password here or via env
  database: process.env.DB_NAME || 'portfolio_db',
  waitForConnections: true,
  connectionLimit: 10
});

const valid = ({ name, email, message }) =>
  typeof name === 'string' && name.trim().length >= 2 && name.length <= 100 &&
  typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 150 &&
  typeof message === 'string' && message.trim().length >= 10 && message.length <= 5000;

app.post('/api/contact', async (req, res) => {
  if (!valid(req.body)) return res.status(400).json({ error: 'Invalid input' });
  const { name, email, message } = req.body;
  try {
    // Parameterized query prevents SQL injection
    await pool.execute(
      'INSERT INTO contact_messages (name, email, message, ip_address) VALUES (?, ?, ?, ?)',
      [name.trim(), email.trim(), message.trim(), req.ip]
    );
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/health', (_, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
