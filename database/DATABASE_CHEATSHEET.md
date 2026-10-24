# 📘 EcoCycle Database — Viva Cheat Sheet & SQL Guide

A quick, beginner-friendly guide explaining what every database file does, the main things to remember, how to answer during viva, essential SQL commands for demonstration, and quick 2-line viva questions.

---

## 📂 1. Database Files Overview

### 📄 [`e_waste.sql`](file:///D:/E-waste/database/e_waste.sql)
* **What it does:** The primary database setup script. Creates `e_waste_db` and the `collection_requests` table, then inserts sample data.
* **Main thing to remember:** 
  1. `CREATE DATABASE IF NOT EXISTS e_waste_db;` creates the database safely.
  2. Creates `collection_requests` with fields: `id` (INT AUTO_INCREMENT PRIMARY KEY), `user_name`, `email`, `phone`, `category`, `item_name`, `quantity`, `address`, `city`, `pickup_date`, `time_slot`, `status` (DEFAULT 'Pending'), and `created_at`.
  3. Inserts 3 sample records for immediate testing across different statuses (`Pending`, `Scheduled`, `Recycled`).
* **How to answer in Viva:** 
  > *"Sir, `e_waste.sql` is our base database script. It creates `e_waste_db`, builds the `collection_requests` table with fields for citizen contact and e-waste details, and seeds sample data."*

---

### 📄 [`migration_auth.sql`](file:///D:/E-waste/database/migration_auth.sql)
* **What it does:** Upgrades the database to add authentication and links requests to logged-in users.
* **Main thing to remember:** 
  1. Creates the `users` table: `id` (PRIMARY KEY), `name`, `email` (UNIQUE), `password` (VARCHAR(255) for bcrypt hashes), `role` (DEFAULT 'citizen'), `created_at`.
  2. Adds `user_id INT NULL` column to `collection_requests` to link each pickup to a registered citizen.
  3. Adds an Index (`idx_collection_requests_user_id`) on `user_id` so MySQL can quickly fetch a citizen's requests without scanning the entire table.
* **How to answer in Viva:** 
  > *"Sir, `migration_auth.sql` updates the database for authentication. It creates the `users` table for credentials and adds a indexed `user_id` foreign key column to link requests to users."*

---

## 🗄️ 2. Database Tables & Schema Summary

```text
Database: e_waste_db

Table 1: users (Stores Citizen and Admin credentials)
├── id          INT AUTO_INCREMENT PRIMARY KEY
├── name        VARCHAR(100) NOT NULL
├── email       VARCHAR(100) NOT NULL UNIQUE
├── password    VARCHAR(255) NOT NULL  (stores bcrypt salt + hash)
├── role        VARCHAR(20) NOT NULL DEFAULT 'citizen' ('citizen' or 'admin')
└── created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP

Table 2: collection_requests (Stores all e-waste pickup requests)
├── id          INT AUTO_INCREMENT PRIMARY KEY
├── user_id     INT NULL (Foreign link to users.id)
├── user_name   VARCHAR(100) NOT NULL
├── email       VARCHAR(100) NOT NULL
├── phone       VARCHAR(15) NOT NULL
├── category    VARCHAR(50) NOT NULL (e.g. Laptops, Batteries, Mobile Phones)
├── item_name   VARCHAR(100) NOT NULL
├── quantity    INT NOT NULL DEFAULT 1
├── address     TEXT NOT NULL
├── city        VARCHAR(50) NOT NULL
├── pickup_date DATE NOT NULL
├── time_slot   VARCHAR(50) NOT NULL
├── status      VARCHAR(20) NOT NULL DEFAULT 'Pending'
└── created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

---

## 💻 3. Essential SQL Commands for Viva & Lab Demonstration

If the teacher asks: *"Open MySQL and show me the data"*, type these exact commands in order:

### 1. Log in to MySQL:
```bash
mysql -u root -p
```
*(Press Enter, then enter your MySQL password, or press Enter if there is no password)*

### 2. View and Select the Database:
```sql
SHOW DATABASES;
USE e_waste_db;
```

### 3. Show Tables:
```sql
SHOW TABLES;
```
*(Outputs: `collection_requests`, `users`)*

### 4. Check Table Schema (Structure):
```sql
DESCRIBE users;
DESCRIBE collection_requests;
```

### 5. View Stored Data:
```sql
-- View all registered users (notice password is encrypted)
SELECT id, name, email, role, created_at FROM users;

-- View all pickup requests
SELECT id, user_name, item_name, category, quantity, status FROM collection_requests;
```

### 6. Filter by Status or User:
```sql
-- See all pending requests
SELECT * FROM collection_requests WHERE status = 'Pending';

-- See requests belonging to citizen with user_id = 1
SELECT * FROM collection_requests WHERE user_id = 1;
```

---

## 🎯 4. Quick 2-Line Viva Questions & Answers (Database & SQL)

**Q1: What database engine and client do you use?**  
**A1:** We use **MySQL** as our relational database management system (RDBMS) connected via the `mysql2/promise` library in Node.js.

**Q2: What is the Primary Key in your tables?**  
**A2:** The `id INT AUTO_INCREMENT` column is the Primary Key in both `users` and `collection_requests` tables, ensuring every record has a unique ID.

**Q3: Why is the `email` column marked `UNIQUE` in the `users` table?**  
**A3:** The `UNIQUE` constraint prevents duplicate accounts by ensuring no two users can register with the same email address.

**Q4: Why is the `password` column `VARCHAR(255)` instead of smaller?**  
**A4:** Because `bcryptjs` generates a 60-character salted hash, so `VARCHAR(255)` safely stores the encrypted string without truncation.

**Q5: What is the relationship between `users` and `collection_requests`?**  
**A5:** A **One-to-Many relationship**; one citizen in the `users` table can create multiple pickup records linked by `user_id`.

**Q6: What is a Database Migration?**  
**A6:** A script like `migration_auth.sql` that applies updates (e.g. adding new tables or columns) to an existing database without deleting existing data.

**Q7: Why did you add an index on `user_id`?**  
**A7:** An index speeds up `SELECT` queries when filtering by `user_id` in the citizen's "My Requests" page so MySQL doesn't scan the whole table.

**Q8: What does `DEFAULT 'Pending'` do in `collection_requests`?**  
**A8:** When a new pickup request is inserted without a specified status, MySQL automatically sets its initial status to `'Pending'`.

**Q9: What is the difference between `INT` and `VARCHAR`?**  
**A9:** `INT` stores whole numeric numbers (e.g., `id`, `quantity`), while `VARCHAR` stores variable-length text strings (e.g., `name`, `email`).

**Q10: How does your application prevent SQL Injection?**  
**A10:** We use parameterized queries with `?` placeholders in our models, so MySQL treats user inputs strictly as data, never as executable SQL code.
