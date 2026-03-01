// ============================================================
// config/db.js — MySQL Database Connection
// Creates a reusable connection pool using mysql2's promise API.
// A pool manages multiple connections — better than one connection.
// ============================================================

const mysql = require('mysql2');
require('dotenv').config();

// Create a pool of MySQL connections using values from .env
const pool = mysql.createPool({
  host: process.env.DB_HOST,     // e.g. localhost
  user: process.env.DB_USER,     // e.g. root
  password: process.env.DB_PASSWORD, // your MySQL password
  database: process.env.DB_NAME,     // nimap_db
  port: process.env.DB_PORT      // default 3306
});

// Test connection once on startup and log result
pool.getConnection((err, conn) => {
  if (err) console.error('DB connection failed:', err.message);
  else { console.log('Connected to MySQL:', process.env.DB_NAME); conn.release(); }
});

// Export the promise-based version so we can use async/await in routes
module.exports = pool.promise();
