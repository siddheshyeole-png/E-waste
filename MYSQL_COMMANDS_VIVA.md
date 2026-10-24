# EcoCycle: MySQL Practical Viva & Command Guide

A beginner-friendly MySQL reference manual tailored specifically for the **EcoCycle — E-Waste Collection & Recycling Management System** college practical viva.

---

## 📌 Project Database Overview

- **Database Name:** `e_waste_db`
- **Primary Tables:**
  1. `collection_requests` — Stores citizen e-waste pickup requests, hardware descriptions, scheduling details, and status.
  2. `users` — Stores citizen and operator login credentials, roles (`citizen` or `admin`), and registration timestamps.

---

## 1. How to Open and Exit MySQL

### Opening MySQL Command Line
1. Open the **MySQL Command Line Client** from your Windows Start Menu, or open **PowerShell / Command Prompt** and run:  & "c:\Program Files\MySQL/MySQL Server 8.0\bin\mysql.exe" -u root -p
PASS:siddhesh@123
   ```bash
   mysql -u root -p
   ```
2. When prompted, enter your MySQL root password (if you set no password during XAMPP/MySQL install, simply press `Enter`).
3. You will see the MySQL greeting and the active prompt:
   ```text
   mysql>
   ```

### Selecting the EcoCycle Database
To start working on EcoCycle tables, execute:
```sql
USE e_waste_db;
``` SELECT * FROM collection_requests 
     SELECT
        id,
        user_name,
         category,
        item_name,
        quantity,
       city,
        pickup_date,
      status
     FROM collection_requests
     ORDER BY id ASC;
MySQL will respond with: `Database changed`.

### Exiting MySQL Safely
To disconnect and close the MySQL shell:
```sql
EXIT;
```
*(or type `QUIT;`)*

---

## 2. Basic Database Commands

Every command in this section is formatted with its purpose, SQL query, explanation, expected result, and a ready-to-speak viva answer.

---

### Command 2.1: View All Databases

**Purpose:** Lists every database available on the MySQL server.

**SQL command:**
```sql
SHOW DATABASES;
```

**Simple explanation:** This command checks all existing databases so you can verify that `e_waste_db` is present.

**Expected result:** A tabular list of database names containing `e_waste_db`, `information_schema`, `mysql`, etc.

**Viva answer:** *"Sir, I use `SHOW DATABASES;` to view all databases stored in the current MySQL server instance."*

---

### Command 2.2: Create the EcoCycle Database (If Not Exists)

**Purpose:** Creates `e_waste_db` safely without throwing an error if it is already present.

**SQL command:**
```sql
CREATE DATABASE IF NOT EXISTS e_waste_db;
```

**Simple explanation:** `CREATE DATABASE` makes a new empty database. `IF NOT EXISTS` prevents a crash if the database was already created.

**Expected result:** `Query OK, 1 row affected` (or `0 rows affected` with 1 warning if it already exists).

**Viva answer:** *"I use `CREATE DATABASE IF NOT EXISTS e_waste_db;` to initialize our project database safely without duplicate errors."*

---

### Command 2.3: Select / Switch to the EcoCycle Database

**Purpose:** Sets `e_waste_db` as the active working database for all following queries.

**SQL command:**
```sql
USE e_waste_db;
```

**Simple explanation:** Tells MySQL that any table operations (like `SELECT` or `DESCRIBE`) must run inside `e_waste_db`.

**Expected result:** `Database changed`.

**Viva answer:** *"I use the `USE` command followed by the database name to make `e_waste_db` the active database."*

---

### Command 2.4: Check Which Database is Currently Active

**Purpose:** Verifies which database is currently selected.

**SQL command:**
```sql
SELECT DATABASE();
```

**Simple explanation:** Calls the built-in MySQL function `DATABASE()` which prints the name of the active database.

**Expected result:** A single row showing `e_waste_db` (or `NULL` if no database is selected).

**Viva answer:** *"The `SELECT DATABASE();` query verifies that I am currently inside `e_waste_db` before running table queries."*

---

### Command 2.5: List All Tables in the Database

**Purpose:** Displays all tables created inside `e_waste_db`.

**SQL command:**
```sql
SHOW TABLES;
```

**Simple explanation:** Lists every table currently stored in `e_waste_db`.

**Expected result:**
```text
+----------------------+
| Tables_in_e_waste_db |
+----------------------+
| collection_requests  |
| users                |
+----------------------+
```

**Viva answer:** *"I run `SHOW TABLES;` to view all the tables in the EcoCycle database, which are `collection_requests` and `users`."*

---

### Command 2.6: Describe Table Structure

**Purpose:** Shows columns, data types, nullability, keys, and defaults of a table.

**SQL command:**
```sql
DESCRIBE collection_requests;
```
*(Shortcut: `DESC collection_requests;`)*

**Simple explanation:** Shows the blueprint of `collection_requests` so you know every field name and type.

**Expected result:** A table with headers: `Field`, `Type`, `Null`, `Key`, `Default`, `Extra`.

**Viva answer:** *"I use `DESCRIBE collection_requests;` to inspect the columns, data types, and primary key definition of the table."*

---

### Command 2.7: View the Complete CREATE TABLE Statement

**Purpose:** Displays the exact SQL statement that created the table, including auto-increment values and engine settings.

**SQL command:**
```sql
SHOW CREATE TABLE collection_requests\G
```
*(Using `\G` at the end formats the output vertically for easy reading on narrow command windows).*

**Simple explanation:** Prints the raw MySQL DDL statement used to build `collection_requests`.

**Expected result:** Detailed `CREATE TABLE` query showing column constraints, primary key, and character encoding (`utf8mb4`).

**Viva answer:** *"I use `SHOW CREATE TABLE` to inspect the complete schema definition and engine constraints of the table."*

---

## 3. Table Structure & Schema Reference

### 3.1 `collection_requests` Table
This table stores every e-waste pickup booking submitted through the React frontend.

| Column Name | Data Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `INT` | NO | *Auto* | **Primary Key** — Unique integer identifier generated automatically. |
| `user_id` | `INT` | YES | `NULL` | Foreign reference linking the request to `users.id` (NULL for legacy requests). |
| `user_name` | `VARCHAR(100)` | NO | *None* | Full name of the citizen scheduling the pickup. |
| `email` | `VARCHAR(100)` | NO | *None* | Contact email address for status receipts. |
| `phone` | `VARCHAR(15)` | NO | *None* | 10-digit mobile contact number. |
| `category` | `VARCHAR(50)` | NO | *None* | E-waste category (e.g., `'Laptops'`, `'Mobile Phones'`). |
| `item_name` | `VARCHAR(100)` | NO | *None* | Name and model of the hardware device (e.g., `'Dell Inspiron 15'`). |
| `quantity` | `INT` | NO | `1` | Number of hardware units for collection. |
| `address` | `TEXT` | NO | *None* | Full street address, flat/office number. |
| `city` | `VARCHAR(50)` | NO | *None* | City name (e.g., `'Pune'`). |
| `pickup_date` | `DATE` | NO | *None* | Scheduled collection date (`YYYY-MM-DD`). |
| `time_slot` | `VARCHAR(50)` | NO | *None* | Chosen time window (e.g., `'Morning (9:00 AM - 12:00 PM)'`). |
| `status` | `VARCHAR(20)` | NO | `'Pending'` | Lifecycle state: `'Pending'`, `'Scheduled'`, `'Recycled'`, `'Cancelled'`. |
| `created_at` | `TIMESTAMP` | YES | `CURRENT_TIMESTAMP` | Automatic database timestamp when the record is created. |

#### Key Concepts to Explain:
- **`PRIMARY KEY (id)`:** Ensures each collection request has a unique identity. No two requests can share the same ID.
- **`AUTO_INCREMENT`:** MySQL automatically adds 1 to the highest ID whenever a new request is created (`1, 2, 3...`).
- **`NOT NULL`:** Mandatory field constraint. MySQL will reject any insert if this value is omitted.
- **`DEFAULT 'Pending'`:** If no status is specified during booking, MySQL assigns `'Pending'` automatically.
- **`INDEX (user_id)`:** An index (`idx_collection_requests_user_id`) speeds up `SELECT ... WHERE user_id = ?` queries for the "My Requests" page.

---

### 3.2 `users` Table
This table stores authenticated citizen and administrator accounts.

```sql
DESCRIBE users;
```

| Column Name | Data Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `INT` | NO | *Auto* | **Primary Key** — Unique user ID. |
| `name` | `VARCHAR(100)` | NO | *None* | User's full name. |
| `email` | `VARCHAR(100)` | NO | *None* | User email address with a **`UNIQUE`** constraint. |
| `password` | `VARCHAR(255)` | NO | *None* | Stores the 60-character bcrypt password hash generated by Node.js. |
| `role` | `VARCHAR(20)` | NO | `'citizen'` | User authorization level (`'citizen'` or `'admin'`). |
| `created_at` | `TIMESTAMP` | YES | `CURRENT_TIMESTAMP` | Account creation timestamp. |

---

## 4. SELECT Commands — Viewing Data

### 4.1 Display All Records
**Purpose:** View all columns and rows in `collection_requests`.
```sql
SELECT * FROM collection_requests;
```
**Simple explanation:** `*` means "all columns". Shows every record currently in the table.

---

### 4.2 Display Selected Columns in Readable Order
**Purpose:** Focus on key operational details instead of cluttering the terminal.
```sql
SELECT id, user_name, category, item_name, quantity, city, status 
FROM collection_requests;
```
**Viva answer:** *"Instead of `SELECT *`, we specify column names to reduce bandwidth and make table outputs readable."*

---

### 4.3 Ascending vs Descending ID Order (Crucial Viva Question)

#### Ascending Order (Oldest first):
```sql
SELECT * FROM collection_requests ORDER BY id ASC;
```
**Meaning:** Sorts records from smallest ID (`1`) to largest ID. Shows the earliest records first.

#### Descending Order with LIMIT (Latest first):
```sql
SELECT * FROM collection_requests ORDER BY id DESC LIMIT 10;
```
**Meaning:** Sorts records starting with the highest ID down to the lowest, and `LIMIT 10` restricts the output to only the top 10 rows. This is the fastest way to view recently submitted pickups.

#### Using `created_at` Timestamp for Chronological Accuracy:
```sql
SELECT id, item_name, status, created_at 
FROM collection_requests 
ORDER BY created_at DESC 
LIMIT 10;
```
**Viva answer:** *"Sorting by `id DESC` shows the highest ID first. However, `ORDER BY created_at DESC` is the most chronologically accurate method because it sorts by the real-world timestamp when the row was committed."*

---

### 4.4 Find a Specific Request by ID
**Purpose:** Retrieves a single pickup record when you know its Primary Key.
```sql
SELECT * FROM collection_requests WHERE id = 1;
```
**Simple explanation:** Uses the `WHERE` clause to filter the table so only the row matching `id = 1` is returned.

---

### 4.5 Filter by Request Status
**Purpose:** Finds all requests waiting for approval.
```sql
SELECT id, user_name, item_name, pickup_date, status 
FROM collection_requests 
WHERE status = 'Pending';
```

---

### 4.6 Filter by City
**Purpose:** Finds pickups originating from a specific city (e.g., Pune).
```sql
SELECT id, user_name, item_name, address, city 
FROM collection_requests 
WHERE city = 'Pune';
```

---

### 4.7 Search Using Pattern Matching (`LIKE`)
**Purpose:** Case-insensitive search for items containing a keyword (e.g., laptop).
```sql
SELECT id, user_name, item_name, category 
FROM collection_requests 
WHERE item_name LIKE '%Laptop%' OR category LIKE '%Laptop%';
```
**Simple explanation:** `%` is a wildcard that matches any characters before or after the word "Laptop".

---

### 4.8 Combining Conditions (`AND`, `OR`, `IN`)

#### Using `AND` (Both conditions must be true):
```sql
SELECT id, user_name, category, city, status 
FROM collection_requests 
WHERE city = 'Pune' AND status = 'Pending';
```

#### Using `IN` (Match any value in a list):
```sql
SELECT id, user_name, status 
FROM collection_requests 
WHERE status IN ('Scheduled', 'Approved');
```

#### Using `BETWEEN` (Filtering date ranges):
```sql
SELECT id, user_name, item_name, pickup_date 
FROM collection_requests 
WHERE pickup_date BETWEEN '2026-10-01' AND '2026-10-31';
```

---

### 4.9 Aggregation: Counting Records

#### Total Count of All Requests:
```sql
SELECT COUNT(*) AS total_requests FROM collection_requests;
```

#### Group Count by Request Status:
```sql
SELECT status, COUNT(*) AS request_count 
FROM collection_requests 
GROUP BY status;
```
**Expected result:**
```text
+-----------+---------------+
| status    | request_count |
+-----------+---------------+
| Pending   |             1 |
| Scheduled |             1 |
| Recycled  |             1 |
+-----------+---------------+
```
**Viva answer:** *"We use `GROUP BY status` with `COUNT(*)` to summarize how many requests are Pending, Scheduled, or Recycled."*

---

### 4.10 Distinct Categories and Cities
**Purpose:** Finds unique categories without duplicate lines.
```sql
SELECT DISTINCT category FROM collection_requests;
```
```sql
SELECT DISTINCT city FROM collection_requests;
```

---

## 5. INSERT Commands — Adding Data

> ⚠️ **Notice:** Only run this command in your viva when your examiner explicitly asks you to insert a test record manually.

### Sample INSERT Query
```sql
-- Insert one test collection request
INSERT INTO collection_requests (
  user_name, email, phone, category, item_name, quantity, address, city, pickup_date, time_slot, status
) VALUES (
  'Vikram Sen',
  'vikram.sen@example.com',
  '9811223344',
  'Computers & Laptops',
  'Dell Latitude E5470',
  1,
  'Flat 102, Shanti Heights, FC Road',
  'Pune',
  '2026-11-05',
  'Morning (9:00 AM - 12:00 PM)',
  'Pending'
);
```

### Explaining the INSERT Syntax:
1. **`INSERT INTO collection_requests (...)`**: Names the destination table and specifies which columns are receiving values.
2. **Column list**: Notice that `id` and `created_at` are omitted because `id` auto-increments and `created_at` defaults to current time.
3. **`VALUES (...)`**: Supplies the actual data in the exact same column order.
4. **Strings and Dates**: Enclosed in single quotes (e.g. `'Pune'`, `'2026-11-05'`).
5. **Numbers**: Written without quotes (e.g. `1`).

### How to Confirm the Record Was Added:
```sql
SELECT * FROM collection_requests ORDER BY id DESC LIMIT 1;
```

---

## 6. UPDATE Commands — Modifying Data

> ⚠️ **Critical Safety Warning:** Always include the `WHERE` clause! An `UPDATE` query without `WHERE` will update **every single row** in your table.

### 6.1 Update Request Status (Simulating Admin Approval)
```sql
UPDATE collection_requests 
SET status = 'Scheduled' 
WHERE id = 1;
```

### 6.2 Reschedule Pickup Date & Time
```sql
UPDATE collection_requests 
SET pickup_date = '2026-10-25', time_slot = 'Afternoon (12:00 PM - 3:00 PM)' 
WHERE id = 1;
```

### 6.3 Update Item Name and Quantity
```sql
UPDATE collection_requests 
SET item_name = 'Dell Inspiron 15 (5000 Series)', quantity = 2 
WHERE id = 1;
```

### Verifying the Change:
```sql
SELECT id, item_name, quantity, pickup_date, status 
FROM collection_requests 
WHERE id = 1;
```

---

## 7. DELETE Commands — Removing Data

> ⚠️ **Critical Safety Warning:** `DELETE` permanently deletes records from the database. Always check the target row first using `SELECT` before executing `DELETE`.

### Step 1: Inspect the Target Row First
```sql
SELECT * FROM collection_requests WHERE id = 999;
```

### Step 2: Delete Only the Matching ID
```sql
DELETE FROM collection_requests WHERE id = 999;
```

### Step 3: Verify Deletion
```sql
SELECT * FROM collection_requests WHERE id = 999;
```
*(Should return: `Empty set`).*

**Viva answer:** *"We must always specify `WHERE id = ?` in `DELETE` statements. Without `WHERE`, MySQL will delete all rows from the table."*

---

## 8. Top Practical Viva Questions & Answers

**Q1: How do you view all databases on the MySQL server?**
> **Answer:** `SHOW DATABASES;`

**Q2: How do you select your project database?**
> **Answer:** `USE e_waste_db;`

**Q3: How do you see all tables inside the database?**
> **Answer:** `SHOW TABLES;`

**Q4: How do you inspect a table's column names and data types?**
> **Answer:** `DESCRIBE collection_requests;` (or `DESC collection_requests;`).

**Q5: How do you display all collection requests?**
> **Answer:** `SELECT * FROM collection_requests;`

**Q6: How do you view only the 10 most recent collection requests?**
> **Answer:** `SELECT * FROM collection_requests ORDER BY id DESC LIMIT 10;`

**Q7: What is the difference between `ORDER BY id ASC` and `ORDER BY id DESC`?**
> **Answer:** `ASC` sorts from smallest to largest (oldest records first), while `DESC` sorts from largest to smallest (newest records first).

**Q8: How do you search for a request by its ID?**
> **Answer:** `SELECT * FROM collection_requests WHERE id = 1;`

**Q9: How do you count the total number of requests in the database?**
> **Answer:** `SELECT COUNT(*) FROM collection_requests;`

**Q10: How do you count requests grouped by their status?**
> **Answer:** `SELECT status, COUNT(*) FROM collection_requests GROUP BY status;`

**Q11: What is a Primary Key?**
> **Answer:** A column (or set of columns) that uniquely identifies every row in a table. In our project, `id` is the Primary Key. It cannot contain `NULL` or duplicate values.

**Q12: What is AUTO_INCREMENT?**
> **Answer:** A MySQL feature that automatically generates a unique sequential integer (1, 2, 3...) whenever a new row is inserted.

**Q13: What does the LIMIT clause do?**
> **Answer:** `LIMIT` restricts the maximum number of rows returned by a query (e.g., `LIMIT 5` returns at most 5 rows).

**Q14: What is the difference between `WHERE` and `ORDER BY`?**
> **Answer:** `WHERE` **filters** which rows are included based on a condition; `ORDER BY` **sorts** the resulting rows.

**Q15: What is the difference between `DELETE`, `DROP`, and `TRUNCATE`?**
> **Answer:**
> - **`DELETE`**: Removes specific rows using `WHERE`. The table structure remains intact.
> - **`TRUNCATE`**: Removes **all rows** quickly and resets auto-increment to 1. Table structure remains.
> - **`DROP`**: Deletes the **entire table and its structure** permanently from the database.

---

## 9. Ready-to-Use Read-Only Viva Demonstration Script

During your viva, you can run this sequence step-by-step to demonstrate complete control over your database:

```sql
-- Step 1: Select EcoCycle database
USE e_waste_db;

-- Step 2: Show currently selected database
SELECT DATABASE();

-- Step 3: Display all tables
SHOW TABLES;

-- Step 4: Display structure of collection_requests
DESCRIBE collection_requests;

-- Step 5: Display first 10 records (Ascending order)
SELECT * FROM collection_requests ORDER BY id ASC LIMIT 10;

-- Step 6: Display latest 10 records (Descending order)
SELECT * FROM collection_requests ORDER BY id DESC LIMIT 10;

-- Step 7: Display selected readable columns
SELECT id, user_name, category, item_name, quantity, city, status 
FROM collection_requests;

-- Step 8: Count total requests
SELECT COUNT(*) AS total_pickup_requests FROM collection_requests;

-- Step 9: Count requests grouped by status
SELECT status, COUNT(*) AS total_in_status 
FROM collection_requests 
GROUP BY status;

-- Step 10: Search for a specific request by ID
SELECT * FROM collection_requests WHERE id = 1;
```

*(This sequence contains only `SELECT`, `SHOW`, `DESCRIBE`, and `USE` commands—it cannot damage or alter your data).*

---

## 10. Common MySQL Errors & Quick Solutions

### 1. Error: `ERROR 1046 (3D000): No database selected`
- **Cause:** You attempted to run a `SELECT` or `DESCRIBE` query before choosing a database.
- **Solution:** Execute `USE e_waste_db;` first.

### 2. Error: `ERROR 1146 (42S02): Table 'e_waste_db.requests' doesn't exist`
- **Cause:** Typo in the table name. The actual table is named `collection_requests`.
- **Solution:** Run `SHOW TABLES;` and use `collection_requests`.

### 3. Error: `ERROR 1054 (42S22): Unknown column 'name' in 'field list'`
- **Cause:** Column name is misspelled. In `collection_requests`, the citizen's name column is `user_name`.
- **Solution:** Run `DESCRIBE collection_requests;` to verify exact column names.

### 4. Error: `ERROR 1064 (42000): You have an error in your SQL syntax`
- **Cause:** Usually a missing comma between columns, unclosed quote `'`, or missing ending semicolon `;`.
- **Solution:** Check your quotes and ensure every SQL query ends with a semicolon `;`.

### 5. Error: `Incorrect date value: '10-10-2026'`
- **Cause:** MySQL requires dates in standard ISO format (`YYYY-MM-DD`).
- **Solution:** Format dates as `'2026-10-10'`.

### 6. Error: `ERROR 1175 (HY000): You are using safe update mode...`
- **Cause:** You ran an `UPDATE` or `DELETE` statement without a `WHERE` clause matching a `KEY` column.
- **Solution:** Always use the primary key: `WHERE id = 1;`.
