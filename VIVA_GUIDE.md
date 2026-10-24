# EcoCycle — WTL Viva & Practical Examination Master Guide
**Project Name:** EcoCycle — E-Waste Collection & Recycling Management System  
**Subject:** Web Technologies Laboratory (WTL) — Computer Engineering  
**Tech Stack:** React 19 (Vite) + Node.js + Express.js + MySQL  
**Prepared For:** Viva Voce & Laboratory Practical Examination  

---

## 📌 Table of Contents
1. [Executive Project Summary](#1-executive-project-summary)
2. [Complete Project Folder Tree & Purpose](#2-complete-project-folder-tree--purpose)
3. [Top 10 Most Critical Files for Viva](#3-top-10-most-critical-files-for-viva)
4. [Master File-by-File Line Number Index (Quick Reference)](#4-master-file-by-file-line-number-index-quick-reference)
5. [How to Change Colors, Fonts, Backgrounds & Animations](#5-how-to-change-colors-fonts-backgrounds--animations)
6. [Complete REST API Reference (Methods, URLs & Handlers)](#6-complete-rest-api-reference-methods-urls--handlers)
7. [Step-by-Step Request Flow: Form to MySQL Database](#7-step-by-step-request-flow-form-to-mysql-database)
8. [MySQL Database Schema & Essential SQL Commands](#8-mysql-database-schema--essential-sql-commands)
9. [Citizen Request Tracking & Lifecycle Management](#9-citizen-request-tracking--lifecycle-management)
10. [How to Start & Demonstrate Every Module](#10-how-to-start--demonstrate-every-module)
11. [Code Audit: Unused Files, Duplications & Complexity](#11-code-audit-unused-files-duplications--complexity)
12. [Incomplete, Missing or Non-Verified Features](#12-incomplete-missing-or-non-verified-features)
13. [Top 15 Viva Questions & Model Answers](#13-top-15-viva-questions--model-answers)

---

## 1. Executive Project Summary

**EcoCycle** is an institutional e-waste management portal connecting **citizens/students** with **collection logistics** and **recycling administrators**.

### Key Architectural Pillars
- **Frontend:** Built with **React 19** and **Vite**. Uses state-lifting, custom hash-based routing with route guards, responsive Vanilla CSS (no CSS frameworks), and semantic HTML5.
- **Backend:** Built with **Node.js** and **Express.js**. Adheres to the modular **MVC (Routes → Controllers → Models → Database)** pattern with CORS, custom request logging, JWT authentication, and bcrypt password hashing.
- **Database:** **MySQL** (`e_waste_db`) accessed via connection pooling (`mysql2/promise`) using parameterized queries (`?`) to prevent SQL Injection.
- **User Roles & Security:** Role-based access control (Citizen vs. Admin) with JWT authentication and bcrypt password encryption.

---

## 2. Complete Project Folder Tree & Purpose

```text
D:\E-waste\
├── backend\                         # Node.js + Express REST API Server
│   ├── config\
│   │   └── db.js                    # MySQL connection pool configuration (mysql2/promise)
│   ├── controllers\
│   │   ├── authController.js        # Registration, login, and JWT token issuance logic
│   │   └── requestController.js     # Collection requests CRUD logic & role authorization
│   ├── middleware\
│   │   ├── authMiddleware.js        # JWT verification (authenticate) & role check (requireAdmin)
│   │   └── logger.js                # Custom request logging middleware (timestamp, method, URL)
│   ├── models\
│   │   ├── requestModel.js          # Direct SQL queries for collection_requests (parameterized)
│   │   └── userModel.js             # Direct SQL queries for users table
│   ├── public\                      # Static assets folder (served via express.static)
│   ├── routes\
│   │   ├── authRoutes.js            # Express router for /api/auth endpoints
│   │   ├── pages.js                 # Express router for root, about, and categories endpoints
│   │   └── requestRoutes.js         # Express router for /api/requests CRUD endpoints
│   ├── .env                         # Server environment variables (port, DB credentials, JWT secret)
│   ├── .env.example                 # Sanitized configuration template
│   ├── app.js                       # Express application entry point & middleware pipeline
│   ├── package.json                 # Backend dependencies & startup scripts ("npm start")
│   └── test_complete_auth_suite.js  # Automated integration test script for auth, CRUD & security
│
├── database\                        # MySQL Database SQL Scripts
│   ├── e_waste.sql                  # Database creation, collection_requests table, and sample data
│   └── migration_auth.sql           # Schema migration: users table, user_id foreign key & index
│
├── frontend\                        # React 19 + Vite Single Page Application (SPA)
│   ├── public\
│   │   ├── hero-illustration.png    # Homepage hero section graphic
│   │   └── logo.svg                 # EcoCycle brand SVG vector logo
│   ├── src\
│   │   ├── components\
│   │   │   ├── Button.jsx           # Reusable button component with variant styling & icons
│   │   │   ├── Footer.jsx           # Reusable website footer with campus links & guidelines
│   │   │   ├── Navbar.jsx           # Responsive navbar with auth state, roles, & mobile menu
│   │   │   └── StatusBadge.jsx      # Color-coded pill badge for request statuses
│   │   ├── pages\
│   │   │   ├── Admin.jsx            # Central operations dashboard (Approve, Schedule, Complete, Delete)
│   │   │   ├── Home.jsx             # Homepage with Hero, How It Works, Categories, and Stats
│   │   │   ├── Login.jsx            # Login form with Citizen / Administrator tab toggle
│   │   │   ├── MyRequests.jsx       # Citizen tracking view with search, filter, and cancellation
│   │   │   ├── Register.jsx         # Citizen registration form with client-side validation
│   │   │   └── RequestPickup.jsx    # 12-rule validated pickup booking form with modal feedback
│   │   ├── App.jsx                  # Main React component, state lifting, API calls & route guards
│   │   ├── main.jsx                 # React DOM mount point (createRoot -> index.html)
│   │   └── style.css                # Comprehensive Vanilla CSS stylesheet (CSS variables & tokens)
│   ├── index.html                   # HTML entry point, Google Fonts, and viewport meta tags
│   ├── package.json                 # Frontend dependencies (React, Vite) & script ("npm run dev")
│   └── vite.config.js               # Vite bundler configuration (port 5173, host 0.0.0.0)
│
├── README.md                        # Overall project documentation
└── VIVA_GUIDE.md                    # This master viva preparation document
```

---

## 3. Top 10 Most Critical Files for Viva

| Rank | File Path | Why It Is Important | Key Topics to Explain |
|:---:|---|---|---|
| **1** | `backend/app.js` | Express Server Entry Point | Middleware stack (`cors`, `express.json`, `logger`), static files, route mounting, 404 handler, global error handler, server startup. |
| **2** | `frontend/src/App.jsx` | React Root Component | State lifting (`requests`, `currentUser`), page routing (`currentPage`), route guards, REST API `fetch` calls (`loadRequests`, `handleAddRequest`, `handleUpdateRequest`, `handleDeleteRequest`). |
| **3** | `frontend/src/style.css` | Design System & Styling | CSS Custom Properties (`:root` tokens for colors, fonts, shadows), button classes, `@keyframes` animations (`pulseAnimation`, `fadeIn`, `slideUp`, `spin`), responsive `@media` queries. |
| **4** | `backend/controllers/requestController.js` | Backend Business Logic | Input validation, role authorization (admin vs citizen), deriving user identity from JWT, request creation, status transitions, admin deletion. |
| **5** | `backend/models/requestModel.js` | Database Query Model | Parameterized SQL queries (`?`) using `mysql2/promise` to protect against SQL Injection; CRUD operations on `collection_requests`. |
| **6** | `frontend/src/pages/RequestPickup.jsx` | Pickup Request Form | Controlled form inputs (`useState`), 12 client-side validation rules (`validateForm`), handling submission, mapping fields to API payload. |
| **7** | `frontend/src/pages/Admin.jsx` | Administrator Console | Role-based view protection, operational telemetry cards, dynamic table filtering (`filter`), status transition buttons (Approve, Schedule, Complete), record deletion. |
| **8** | `backend/middleware/authMiddleware.js` | Security & Authorization | JWT verification via `jwt.verify()`, extracting `Bearer` token from `Authorization` header, role-based guard `requireRole('admin')`. |
| **9** | `backend/controllers/authController.js` | User Authentication Logic | Registration with validation, bcrypt password hashing (10 salt rounds), login verification, JWT token signing. |
| **10** | `frontend/src/pages/MyRequests.jsx` | Citizen Request Tracking | Citizen-facing request history and tracking view with status badges, date formatting, and citizen cancellation for pending requests. |

---

## 4. Master File-by-File Line Number Index (Quick Reference)

### A. Frontend (React + CSS)
| Feature / Element | Exact File Path | Line Numbers |
|---|---|---|
| **CSS Variables (Colors, Fonts, Status Colors)** | `frontend/src/style.css` | Lines 7–78 |
| **Primary Theme Colors (`--primary`, `--forest-base`)** | `frontend/src/style.css` | Lines 9–14 |
| **Background Color (`--bg-page: #faf8ff`)** | `frontend/src/style.css` | Line 26, Line 96 |
| **Status Colors (Pending, Approved, Scheduled, Recycled)** | `frontend/src/style.css` | Lines 38–62 |
| **Fonts Configuration (`Inter`, `Plus Jakarta Sans`)** | `frontend/src/style.css`<br>`frontend/index.html` | Lines 64–65<br>Lines 9–14 |
| **Button Styles (`.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`)** | `frontend/src/style.css` | Lines 170–225 |
| **Reusable Button Component** | `frontend/src/components/Button.jsx` | Lines 1–24 |
| **Status Badge Component** | `frontend/src/components/StatusBadge.jsx` | Lines 1–15 |
| **CSS Animation: `@keyframes pulseAnimation`** | `frontend/src/style.css` | Lines 163–167 |
| **CSS Animation: `@keyframes fadeIn`** | `frontend/src/style.css` | Lines 1370–1373 |
| **CSS Animation: `@keyframes slideUp`** | `frontend/src/style.css` | Lines 2750–2753 |
| **CSS Animation: `@keyframes spin`** | `frontend/src/style.css` | Lines 2979–2982 |
| **Responsive Media Query: Tablet (<= 1024px)** | `frontend/src/style.css` | Lines 2760–2806 |
| **Responsive Media Query: Mobile (<= 768px)** | `frontend/src/style.css` | Lines 2809–2965 |
| **React DOM Root Mount (`createRoot`)** | `frontend/src/main.jsx` | Lines 6–10 |
| **API Base URL Definitions** | `frontend/src/App.jsx`<br>`frontend/src/pages/Login.jsx`<br>`frontend/src/pages/Register.jsx` | Lines 12–13<br>Line 4<br>Line 4 |
| **Page Routing State (`currentPage`) & Hash Sync** | `frontend/src/App.jsx` | Lines 53–64 |
| **Route Guards (`my-requests`, `admin`)** | `frontend/src/App.jsx` | Lines 169–195 |
| **API Load Requests (`GET /api/requests`)** | `frontend/src/App.jsx` | Lines 102–137 |
| **API Create Request (`POST /api/requests`)** | `frontend/src/App.jsx` | Lines 230–263 |
| **API Update Request (`PUT /api/requests/:id`)** | `frontend/src/App.jsx` | Lines 266–300 |
| **API Delete Request (`DELETE /api/requests/:id`)** | `frontend/src/App.jsx` | Lines 303–329 |
| **Conditional Page Rendering (Main Content)** | `frontend/src/App.jsx` | Lines 370–416 |
| **Navigation Bar & Mobile Drawer** | `frontend/src/components/Navbar.jsx` | Lines 21–245 |
| **Homepage Hero & Action Buttons** | `frontend/src/pages/Home.jsx` | Lines 184–233 |
| **Pickup Request Form State (`formData`)** | `frontend/src/pages/RequestPickup.jsx` | Lines 6–22 |
| **Pickup Request 12 Validation Rules (`validateForm`)** | `frontend/src/pages/RequestPickup.jsx` | Lines 89–170 |
| **Pickup Request Submission (`handleSubmit`)** | `frontend/src/pages/RequestPickup.jsx` | Lines 173–264 |
| **Citizen Login Component & Form Submission** | `frontend/src/pages/Login.jsx` | Lines 44–74 |
| **Citizen Registration Component & Validation** | `frontend/src/pages/Register.jsx` | Lines 26–88 |
| **My Requests Search & Status Filter (`filter()`)** | `frontend/src/pages/MyRequests.jsx` | Lines 14–40 |
| **My Requests Stepper & Active Van Tracker** | `frontend/src/pages/MyRequests.jsx` | Lines 348–440 |
| **My Requests Cancellation Button (Pending only)** | `frontend/src/pages/MyRequests.jsx` | Lines 519–538 |
| **Admin Console Access Guard** | `frontend/src/pages/Admin.jsx` | Lines 16–41 |
| **Admin Status Transition Buttons (Approve/Schedule/Complete)** | `frontend/src/pages/Admin.jsx` | Lines 339–371 |
| **Admin Delete Record Button** | `frontend/src/pages/Admin.jsx` | Lines 373–382 |

---

### B. Backend (Node.js, Express, MySQL)
| Feature / Element | Exact File Path | Line Numbers |
|---|---|---|
| **Express App Initialization & Port Setup** | `backend/app.js` | Lines 18–19 |
| **CORS Configuration (Localhost regex)** | `backend/app.js` | Lines 22–27 |
| **Body Parsers (`json`, `urlencoded`)** | `backend/app.js` | Lines 31–34 |
| **Custom Logger Middleware Registration** | `backend/app.js` | Line 38 |
| **Static File Serving (`public` folder)** | `backend/app.js` | Line 42 |
| **Route Mounting (`/api/auth`, `/api/requests`, `/`)** | `backend/app.js` | Lines 46–52 |
| **404 Not Found Middleware** | `backend/app.js` | Lines 56–60 |
| **Global Error Handling Middleware** | `backend/app.js` | Lines 64–70 |
| **Startup MySQL Connection Verification** | `backend/app.js` | Lines 73–83 |
| **HTTP Server Startup (`app.listen`)** | `backend/app.js` | Lines 86–88 |
| **MySQL Pool Creation (`mysql2/promise`)** | `backend/config/db.js` | Lines 10–18 |
| **JWT Verification Middleware (`authenticate`)** | `backend/middleware/authMiddleware.js` | Lines 7–28 |
| **Role Guard Middleware (`requireAdmin`)** | `backend/middleware/authMiddleware.js` | Lines 31–50 |
| **Custom Logger Implementation** | `backend/middleware/logger.js` | Lines 4–22 |
| **Auth Routes (`/register`, `/login`, `/me`)** | `backend/routes/authRoutes.js` | Lines 9–16 |
| **Requests Routes (GET, POST, PUT, DELETE)** | `backend/routes/requestRoutes.js` | Lines 10–25 |
| **Informational Routes (`/`, `/api/about`, `/api/categories`)** | `backend/routes/pages.js` | Lines 8–41 |
| **Citizen Registration Controller (`register`)** | `backend/controllers/authController.js` | Lines 15–108 |
| **Citizen/Admin Login Controller (`login`)** | `backend/controllers/authController.js` | Lines 110–201 |
| **Current User Verification Controller (`getMe`)** | `backend/controllers/authController.js` | Lines 204–212 |
| **Get All Requests Controller (Admin vs Citizen filter)** | `backend/controllers/requestController.js` | Lines 9–29 |
| **Get Single Request Controller (Ownership check)** | `backend/controllers/requestController.js` | Lines 31–55 |
| **Create Request Controller (Identity derivation & validation)** | `backend/controllers/requestController.js` | Lines 59–132 |
| **Update Request Controller (Admin vs Citizen cancellation)** | `backend/controllers/requestController.js` | Lines 137–202 |
| **Delete Request Controller (Admin only)** | `backend/controllers/requestController.js` | Lines 205–230 |
| **Model: `getAllRequests` Query** | `backend/models/requestModel.js` | Lines 8–13 |
| **Model: `getRequestsByUserId` Query** | `backend/models/requestModel.js` | Lines 16–22 |
| **Model: `createRequest` INSERT Query** | `backend/models/requestModel.js` | Lines 34–73 |
| **Model: `updateRequest` UPDATE Query** | `backend/models/requestModel.js` | Lines 76–116 |
| **Model: `updateStatus` Atomic Status Query** | `backend/models/requestModel.js` | Lines 119–130 |
| **Model: `deleteRequest` DELETE Query** | `backend/models/requestModel.js` | Lines 133–139 |
| **Model: User Account Queries (`createUser`, `findUserByEmail`)** | `backend/models/userModel.js` | Lines 7–32 |
| **Citizen Request History View** | `frontend/src/pages/MyRequests.jsx` | Lines 1–85 |

---

## 5. How to Change Colors, Fonts, Backgrounds & Animations

If your examiner asks: *"Change the primary color to blue,"* or *"Slow down the animation,"* or *"Change the background,"* here is exactly what to edit in `frontend/src/style.css`:

### 1. Changing Website Colors
Open `frontend/src/style.css` at **Lines 7–24**:
```css
:root {
  /* Change the primary brand green (#16a34a) to blue */
  --primary: #2563eb;         /* <--- Edit this line */
  --primary-hover: #1d4ed8;   /* <--- Edit hover state */
  --primary-light: #dbeafe;   /* <--- Light background accent */
  --forest-base: #0f172a;     /* <--- Dark header base */
}
```

### 2. Changing Background Color
Open `frontend/src/style.css` at **Line 26 & Line 96**:
```css
/* Line 26: Change the variable */
--bg-page: #f8fafc;  /* Default is #faf8ff. Change to #ffffff or #f1f5f9 */

/* Line 96: Applied to body */
body {
  background-color: var(--bg-page);
}
```

### 3. Changing Typography & Fonts
Open `frontend/src/style.css` at **Lines 64–65**:
```css
--font-heading: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
--font-body: 'Inter', system-ui, -apple-system, sans-serif;
```

### 4. Modifying Animations
All keyframe animations are located in `frontend/src/style.css`:

1. **Pulse Dot Animation (Green Live Status Indicator)**
   - Definition: **Lines 163–167**
   - Usage: **Line 160** (`animation: pulseAnimation 2s infinite;`)
   - To make it faster, change `2s` to `1s`.

2. **Fade-In Animation (Alert Banners & Modals)**
   - Definition: **Lines 1370–1373**
   - Usage: **Line 1367** (`animation: fadeIn 0.3s ease;`)

3. **Slide-Up Animation (Toast Notifications)**
   - Definition: **Lines 2750–2753**
   - Usage: **Line 2747** (`animation: slideUp 0.3s ease;`)

4. **Spin Animation (Loading Spinner)**
   - Definition: **Lines 2979–2982**
   - Usage: **Line 2985** (`animation: spin 1.2s linear infinite;`)

---

## 6. Complete REST API Reference (Methods, URLs & Handlers)

The backend exposes the following RESTful API endpoints on `http://localhost:5000`:

| HTTP Method | Route URL | Controller Function | Auth Required | Purpose |
|:---:|---|---|:---:|---|
| **GET** | `/` | `pages.js` (Inline) | No | Returns API welcome message. |
| **GET** | `/api/about` | `pages.js` (Inline) | No | Returns system description, version, and academic metadata. |
| **GET** | `/api/categories` | `pages.js` (Inline) | No | Returns JSON array of 8 standard e-waste categories. |
| **POST** | `/api/auth/register` | `authController.register` | No | Registers citizen account; hashes password with bcrypt. |
| **POST** | `/api/auth/login` | `authController.login` | No | Validates credentials; returns signed JWT token. |
| **GET** | `/api/auth/me` | `authController.getMe` | Yes (Bearer) | Validates active session token; returns user details. |
| **GET** | `/api/requests` | `requestController.getAllRequests` | Yes (Bearer) | **Admin:** returns all requests. **Citizen:** returns own requests. |
| **GET** | `/api/requests/:id` | `requestController.getRequestById` | Yes (Bearer) | Retrieves single request; verifies citizen ownership. |
| **POST** | `/api/requests` | `requestController.createRequest` | Yes (Bearer) | Inserts new request bound to citizen ID with status `'Pending'`. |
| **PUT** | `/api/requests/:id` | `requestController.updateRequest` | Yes (Bearer) | **Admin:** full update & status change. **Citizen:** cancel only. |
| **DELETE** | `/api/requests/:id` | `requestController.deleteRequest` | Yes (Admin) | Permanently deletes request from database. |

---

## 7. Step-by-Step Request Flow: Form to MySQL Database

When asked: *"Explain what happens under the hood when a citizen submits a pickup request,"* describe this exact 10-step sequence:

```text
[Citizen Browser]
       │ 1. User fills form fields (Name, Phone, Category, Date, Slot)
       │ 2. Client-side validation runs in validateForm()
       ▼
[RequestPickup.jsx]
       │ 3. Dispatches payload to App.jsx handleAddRequest()
       ▼
[App.jsx]
       │ 4. Issues HTTP POST fetch to http://localhost:5000/api/requests
       │    Includes 'Authorization: Bearer <jwt_token>' header
       ▼
[Express Server: app.js]
       │ 5. Executes cors() -> express.json() body parser -> logger middleware
       ▼
[authMiddleware.js]
       │ 6. Verifies JWT token via jwt.verify(); attaches decoded user to req.user
       ▼
[requestController.js]
       │ 7. createRequest() validates phone (10 digits) & quantity (>0);
       │    Derives owner user_id from req.user
       ▼
[requestModel.js]
       │ 8. Executes parameterized SQL query via mysql2 pool:
       │    INSERT INTO collection_requests (...) VALUES (?, ?, ?, ...)
       ▼
[MySQL: e_waste_db]
       │ 9. Inserts row, generates auto-increment ID, stores 'Pending' status
       ▼
[UI Synchronization]
       │ 10. React receives 201 Created response, updates requests state array,
       │     shows alert confirmation, and refreshes the list in MyRequests & Admin
```

---

## 8. MySQL Database Schema & Essential SQL Commands

### Database Name: `e_waste_db`

#### Table 1: `collection_requests` (Core Logistics Table)
Created in `database/e_waste.sql` (Lines 13–27):
| Column Name | Data Type | Modifiers | Description |
|---|---|---|---|
| `id` | `INT` | `AUTO_INCREMENT PRIMARY KEY` | Unique request identifier |
| `user_id` | `INT` | `NULL` (Indexed) | Foreign key reference to citizen in `users` |
| `user_name` | `VARCHAR(100)` | `NOT NULL` | Citizen full name |
| `email` | `VARCHAR(100)` | `NOT NULL` | Citizen email address |
| `phone` | `VARCHAR(15)` | `NOT NULL` | 10-digit mobile contact number |
| `category` | `VARCHAR(50)` | `NOT NULL` | E-waste category (e.g., Laptops) |
| `item_name` | `VARCHAR(100)` | `NOT NULL` | Specific model/item description |
| `quantity` | `INT` | `NOT NULL DEFAULT 1` | Unit count |
| `address` | `TEXT` | `NOT NULL` | Street address for pickup |
| `city` | `VARCHAR(50)` | `NOT NULL` | City name |
| `pickup_date` | `DATE` | `NOT NULL` | Scheduled collection date |
| `time_slot` | `VARCHAR(50)` | `NOT NULL` | Morning / Afternoon / Evening |
| `status` | `VARCHAR(20)` | `NOT NULL DEFAULT 'Pending'` | Pending / Approved / Scheduled / Recycled / Cancelled |
| `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Timestamp of submission |

#### Table 2: `users` (Citizen Authentication Table)
Created in `database/migration_auth.sql` (Lines 10–17):
- Columns: `id` (PK), `name`, `email` (UNIQUE), `password` (bcrypt hash), `role` (`'citizen'`), `created_at`.

---

### Essential SQL Commands to Know for Viva

1. **Log in to MySQL via Command Line:**
   ```sql
   mysql -u root -p
   ```

2. **Select and Inspect Database:**
   ```sql
   SHOW DATABASES;
   USE e_waste_db;
   SHOW TABLES;
   DESCRIBE collection_requests;
   ```

3. **View All Requests:**
   ```sql
   SELECT id, user_name, category, item_name, city, status, created_at 
   FROM collection_requests 
   ORDER BY id DESC;
   ```

4. **Filter Requests by Status:**
   ```sql
   SELECT * FROM collection_requests WHERE status = 'Pending';
   SELECT * FROM collection_requests WHERE status = 'Scheduled';
   ```

5. **Manually Update a Request's Status (Viva Demonstration):**
   ```sql
   UPDATE collection_requests SET status = 'Scheduled' WHERE id = 1;
   ```

6. **Count Requests Grouped by Status:**
   ```sql
   SELECT status, COUNT(*) AS total_count 
   FROM collection_requests 
   GROUP BY status;
   ```

---

## 9. Citizen Request Tracking & Lifecycle Management

Located at: `frontend/src/pages/MyRequests.jsx`  
URL: `http://localhost:5173/#my-requests` (when logged in as a Citizen)

### What This Demonstrates for Lab Evaluation:
- **Filtered Data Fetching**: Retrieves only the logged-in citizen's pickup requests using authenticated JWT token (`Authorization: Bearer <token>`).
- **Dynamic Status Progression**: Visualizes real-time status transitions: `Pending` → `Approved` → `Scheduled` → `Collected` → `Recycled`.
- **Citizen Self-Service Cancellation**: Allows citizens to cancel their own requests while status is still `Pending` via `PUT /api/requests/:id`.
- **Responsive Card Layout**: Displays pickup category, address, scheduled date, and item details cleanly without table overflow.

### Viva Note on State vs Real-Time Updates:
> *"The React client manages local UI state reactively. When a citizen submits or cancels a request, the component updates application state without requiring a full browser page refresh."*

---

## 10. How to Start & Demonstrate Every Module

### Step 1: Start MySQL Database
Ensure your local MySQL service is active (via XAMPP, MySQL Community Server, or Services console on port `3306`).
Make sure the database and tables are loaded:
```bash
mysql -u root -p < D:\E-waste\database\e_waste.sql
mysql -u root -p < D:\E-waste\database\migration_auth.sql
```

### Step 2: Start Backend Server (Node.js + Express)
Open Terminal 1:
```powershell
cd D:\E-waste\backend
npm start
```
*Expected Console Output:*
```text
MySQL database connected successfully
E-Waste backend server running on port 5000
```

### Step 3: Start Frontend Application (React + Vite)
Open Terminal 2:
```powershell
cd D:\E-waste\frontend
npm run dev
```
*Expected URL:* `http://localhost:5173`

### Step 4: Access Application & Test Flows
Open browser at `http://localhost:5173` to test Citizen Registration, Login, Request Pickup, My Requests, and Admin Dashboard.

---

## 11. Code Audit: Unused Files, Duplications & Complexity

### A. Non-Production Testing Files
1. **`backend/test_complete_auth_suite.js`:**
   - Standalone automated integration test runner testing citizen registration, login, role separation, request CRUD, data isolation, and status lifecycle. It can be run on demand with `node test_complete_auth_suite.js`.

### B. Dependency Inspection
- **Backend (`backend/package.json`):** 6 dependencies (`bcryptjs`, `cors`, `dotenv`, `express`, `jsonwebtoken`, `mysql2`). All 6 are actively used in the codebase.
- **Frontend (`frontend/package.json`):** Clean setup using native `react`, `react-dom`, and Vite dev tools. No redundant heavy UI libraries (icons are loaded via Google CDN).

---

## 12. Incomplete, Missing or Non-Verified Features

Be honest in your viva if asked about these specific features:
1. **Password Reset / "Forgot Password" Flow:**
   - Registration and Login are fully functional, but there is no automated email password-reset workflow implemented.
2. **Live GPS Vehicle Location:**
   - The "Live Tracking" view in `MyRequests.jsx` displays a real-time progress stepper (Submitted → Approved → Scheduled → Collected → Recycled) with mock driver telemetry (`Van #KA-05-9921`), but it is not linked to real GPS hardware or Google Maps APIs.
3. **Payment or Incentive Settlement Gateway:**
   - Recycling credit points and free pickup are tracked textually, but no financial banking payment gateway is integrated.

---

## 13. Top 15 Viva Questions & Model Answers

### Q1: What architecture does this project follow?
> **Answer:** *"The project follows a decoupled client-server architecture. The frontend is a React Single Page Application (SPA) built with Vite. The backend is a RESTful API built on Node.js and Express following the Modular MVC (Model-View-Controller) pattern. Data is persistently stored in a MySQL database."*

### Q2: What is the difference between declarative and imperative DOM handling?
> **Answer:** *"In **imperative DOM manipulation** (traditional JavaScript), we write explicit step-by-step instructions telling the browser how to find elements (`document.getElementById`) and modify them (`.innerHTML`, `.appendChild`). In **declarative rendering** (used in React), we specify *what* the UI should look like based on current state (`useState`). When state changes, React's Virtual DOM calculates the diff and updates the real DOM automatically."*

### Q3: How do you prevent SQL Injection in this project?
> **Answer:** *"We use **parameterized queries with prepared statements** (`?` placeholders) in Node.js (`mysql2/promise`). The MySQL database engine treats user input strictly as literal values, never as executable SQL commands, completely preventing SQL injection."*

### Q4: How is user authentication handled?
> **Answer:** *"We use stateless **JSON Web Tokens (JWT)**. When a citizen or administrator logs in, the backend signs and returns a JWT token. The frontend stores this token in `localStorage` and attaches it in the `Authorization: Bearer <token>` header with subsequent API requests. The `authMiddleware.js` verifies the token using `jwt.verify()`."*

### Q5: How are passwords stored securely?
> **Answer:** *"Passwords are never stored in plain text. We use `bcryptjs.hash()` with 10 salt rounds before saving to the `users` table. Bcrypt uses a one-way cryptographic hash with automatic salting that resists rainbow table attacks."*

### Q6: What is CORS and why is it needed?
> **Answer:** *"CORS stands for Cross-Origin Resource Sharing. Because our React frontend runs on port `5173` and our Express backend runs on port `5000`, the browser's Same-Origin Policy would block API calls. We configure the `cors` middleware in `backend/app.js` to explicitly allow requests originating from local development ports."*

### Q7: What is middleware in Express? Give two examples from your project.
> **Answer:** *"Middleware functions are functions that have access to the request (`req`), response (`res`), and the `next` function in the application’s request-response cycle. In our project:
> 1. `express.json()` parses incoming JSON request bodies.
> 2. `authMiddleware.js` intercepts requests to `/api/requests`, verifies the JWT token, and blocks unauthenticated requests."*

### Q8: What does `next()` do in Express middleware?
> **Answer:** *"The `next()` function passes control to the next middleware or route handler in the execution stack. If a middleware does not end the request-response cycle and fails to call `next()`, the request will hang indefinitely."*

### Q9: What is 'State Lifting' in React and where is it used?
> **Answer:** *"State lifting is moving shared state up to the closest common ancestor component so multiple child components can share it. In `App.jsx`, we lift the `requests` array and `currentUser` state to `App`, allowing `Navbar`, `RequestPickup`, `MyRequests`, and `Admin` to share and update the same synchronized data."*

### Q10: How does client-side routing work without React Router?
> **Answer:** *"We manage routing using React state (`currentPage`) synchronized with `window.location.hash` and `localStorage`. In `App.jsx`, we conditionally render components like `{currentPage === 'home' && <Home />}` and enforce route guards inside the `handleNavigate` function."*

### Q11: What HTTP status codes does your REST API return?
> **Answer:**
> - `200 OK`: Successful retrieval or update.
> - `201 Created`: Successful creation of a new pickup request or user.
> - `400 Bad Request`: Validation failure (e.g. invalid email format or 10-digit phone requirement).
> - `401 Unauthorized`: Missing, invalid, or expired authentication token.
> - `403 Forbidden`: Insufficient role permissions (e.g. citizen trying to access admin endpoints).
> - `404 Not Found`: Request ID does not exist in the database.
> - `500 Internal Server Error`: Unhandled server-side database or runtime exception.

### Q12: How does the Admin dashboard update a request's status?
> **Answer:** *"When an admin clicks 'Approve', 'Schedule', or 'Complete' in `Admin.jsx`, it calls `handleStatusChange(id, newStatus)`. This triggers an HTTP `PUT /api/requests/:id` with body `{ status: newStatus }` and the Admin's JWT token. The backend updates the database via `UPDATE collection_requests SET status = ? WHERE id = ?`, and the React frontend updates its state array via `map()` to re-render the status badge immediately."*

### Q13: Can a citizen modify someone else's request?
> **Answer:** *"No. In `backend/controllers/requestController.js`, both `getRequestById` and `updateRequest` check `if (user.role !== 'admin' && request.user_id !== user.id)`. If an ID mismatch occurs, the server responds with HTTP 403 Forbidden. Furthermore, citizens are only allowed to set the status to 'Cancelled', and only if the current status is 'Pending'."*

### Q14: What is Connection Pooling in MySQL?
> **Answer:** *"Connection pooling (`mysql2.createPool` in `backend/config/db.js`) maintains a cache of database connections that can be reused across requests rather than opening and closing a new connection on every single query. This significantly enhances performance and reduces server overhead."*

### Q15: How is responsive design achieved in your CSS?
> **Answer:** *"We use standard CSS Media Queries (`@media (max-width: 1024px)` for tablets and `@media (max-width: 768px)` for mobile devices) in `frontend/src/style.css`. On mobile, grid layouts collapse from multi-column to single-column (`grid-template-columns: 1fr`), horizontal navigation is hidden behind an interactive hamburger drawer, and tables switch to a responsive card layout."*

---
*Document generated for EcoCycle WTL Examination. Good luck with your viva!*
