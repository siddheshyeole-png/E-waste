// backend/config/db.js
// Database connection configuration using mysql2/promise
//
// Viva Tip: Explain that this file sets up a reusable MySQL connection pool.
// mysql2/promise allows us to use modern JavaScript 'async/await' syntax
// instead of messy nested callback functions.

const mysql = require('mysql2/promise');
const path = require('path');

// Load environment variables from backend/.env into process.env
// path.join(__dirname, '../.env') guarantees the exact absolute path to .env
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// Create a connection pool using environment variables
// Viva Tip: Connection pooling creates and keeps open a pool of database connections.
// Instead of creating a new connection for every single HTTP request (which is slow),
// Express borrows an existing connection, runs the query, and returns it to the pool.
const pool = mysql.createPool({
  // Credentials loaded from process.env with fallback values for local development
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'e_waste_db',

  // waitForConnections: If all 10 connections are busy, incoming queries will wait
  // rather than failing immediately with a connection error
  waitForConnections: true,

  // connectionLimit: Maximum number of simultaneous active connections allowed (10)
  connectionLimit: 10,

  // queueLimit: Maximum number of connection requests the pool will queue before returning an error
  // 0 means there is no limit on the waiting queue size
  queueLimit: 0
});

// Export the pool so models and controllers can execute SQL queries using pool.query()
module.exports = pool;

