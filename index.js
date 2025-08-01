const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
const port = 3000;

let conn = null;

const initMySQL = async () => {
  try {
    conn = await mysql.createConnection({
      host: 'db',
      user: 'root',
      password: 'root',
      database: 'mydatabase'
    });
    console.log('MySQL connection established');
  } catch (err) {
    console.error('Failed to create MySQL connection:', err.message);
    process.exit(1); // Exit if DB connection fails
  }
};

app.get('/hello-world', (req, res) => {
  res.send('Hello, World!');
});

app.get('/users', async (req, res) => {
  try {
    const [results] = await conn.query('SELECT * FROM users');
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, async () => {
  await initMySQL();
  console.log(`Server is running at http://localhost:${port}`);
});