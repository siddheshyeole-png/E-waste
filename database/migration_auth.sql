-- ==========================================================
-- E-Waste Collection & Recycling Management System (EcoCycle)
-- Migration Script: migration_auth.sql
-- Step 2: Citizen & Admin Authentication Architecture
-- Purpose: Upgrades the database to support user accounts and linked requests.
-- Viva Tip: Explain that a "migration" applies schema updates to an existing database safely.
-- ==========================================================

USE e_waste_db;

-- 1. Create citizen user accounts table for Node.js / React authentication
-- Stores registered citizens and administrators who log into EcoCycle.
CREATE TABLE IF NOT EXISTS users (
  -- id: Primary key that auto-increments for every newly registered user
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  -- email: UNIQUE constraint prevents two accounts from using the same email address
  email VARCHAR(100) NOT NULL UNIQUE,
  -- password: Sized to 255 characters to store secure password hashes (e.g., bcrypt)
  password VARCHAR(255) NOT NULL,
  -- role: Distinguishes regular users ('citizen') from administrators ('admin')
  role VARCHAR(20) NOT NULL DEFAULT 'citizen',
  -- created_at: Timestamp recording when the account was registered
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Add owner reference user_id to collection_requests if not already present
-- Preserves existing historical records by leaving user_id as NULL (Legacy records)
-- Viva Tip: We query INFORMATION_SCHEMA first to check if 'user_id' already exists.
-- If missing, we run ALTER TABLE; if already present, we run a harmless SELECT 1.
-- This makes the migration "idempotent" (safe to run multiple times without errors).
SET @dbname = DATABASE();
SET @tablename = "collection_requests";
SET @columnname = "user_id";
SET @preparedStatement = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (column_name = @columnname)
  ) > 0,
  "SELECT 1",
  "ALTER TABLE collection_requests ADD COLUMN user_id INT NULL AFTER id"
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- 3. Add index on user_id for fast citizen queries
-- Viva Tip: An index works like a book index. It allows MySQL to quickly find
-- all requests belonging to a specific citizen without scanning every row in the table.
-- This speeds up the "My Requests" page significantly.
SET @indexname = "idx_collection_requests_user_id";
SET @preparedStatementIndex = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (index_name = @indexname)
  ) > 0,
  "SELECT 1",
  "CREATE INDEX idx_collection_requests_user_id ON collection_requests(user_id)"
));
PREPARE createIndexIfNotExists FROM @preparedStatementIndex;
EXECUTE createIndexIfNotExists;
DEALLOCATE PREPARE createIndexIfNotExists;

