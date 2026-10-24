# 📘 EcoCycle Backend — Viva Cheat Sheet & File Guide

A quick, beginner-friendly guide explaining what every backend file does, the main thing to remember, and exactly how to answer the examiner during viva.

---

## 📂 1. Root & Server Entry Files

### 📄 [`app.js`](file:///D:/E-waste/backend/app.js)
* **What it does:** The main entry point and setup file for the Node.js + Express backend server.
* **Main thing to remember:** 
  1. Configures global middleware: `cors()`, `express.json()`, and custom `logger`.
  2. Mounts all routes: `/api/auth`, `/api/requests`, and `/`.
  3. Starts listening for incoming requests on port `5000`.
* **How to answer in Viva:** 
  > *"Sir, `app.js` is the main entry point of our backend. It configures Express, enables CORS and JSON parsing, mounts our API routes, and starts the server on port 5000."*

---

### 📄 [`package.json`](file:///D:/E-waste/backend/package.json)
* **What it does:** The project manifest file listing all backend packages, dependencies, and start scripts.
* **Main thing to remember:** Key dependencies: `express` (web server), `mysql2` (database driver with Promises), `bcryptjs` (password hashing), `jsonwebtoken` (JWT tokens), `cors` (cross-origin sharing), and `dotenv` (environment variables). Script: `npm start` runs `node app.js`.
* **How to answer in Viva:** 
  > *"Sir, `package.json` contains our backend dependencies including Express, MySQL2, bcryptjs for password security, and jsonwebtoken for session authentication."*

---

### 📄 [`.env` / `.env.example`](file:///D:/E-waste/backend/.env.example)
* **What it does:** Stores sensitive configuration settings and environment variables securely outside the codebase.
* **Main thing to remember:** Holds database credentials (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`), server port (`PORT=5000`), and secret keys (`JWT_SECRET`).
* **How to answer in Viva:** 
  > *"Sir, `.env` stores sensitive credentials like database passwords and our JWT secret key so they are never hardcoded directly into the source code."*

---

## 📂 2. Database Configuration (`config/`)

### 📄 [`config/db.js`](file:///D:/E-waste/backend/config/db.js)
* **What it does:** Sets up and exports a reusable MySQL connection pool using `mysql2/promise`.
* **Main thing to remember:** 
  1. Uses **Connection Pooling** (max 10 connections) instead of opening a slow new connection for every single HTTP request.
  2. Uses `/promise` to allow modern `async/await` syntax instead of callback hell.
* **How to answer in Viva:** 
  > *"Sir, `db.js` creates a MySQL connection pool using `mysql2/promise`. It allows multiple concurrent requests to reuse database connections efficiently with `async/await`."*

---

## 📂 3. Middleware (`middleware/`)

### 📄 [`middleware/authMiddleware.js`](file:///D:/E-waste/backend/middleware/authMiddleware.js)
* **What it does:** Security guard functions that authenticate JWT tokens and enforce role permissions before reaching controllers.
* **Main thing to remember:** 
  1. `authenticate`: Reads `Authorization: Bearer <token>`, verifies with `jwt.verify()`, and attaches `req.user`. Returns `401 Unauthorized` if invalid.
  2. `requireAdmin`: Checks `req.user.role === 'admin'`. Returns `403 Forbidden` if a non-admin tries to perform an admin action.
* **How to answer in Viva:** 
  > *"Sir, `authMiddleware.js` verifies the incoming JWT token to authenticate the user and checks if the user has the required role, like Admin, before granting access."*

---

### 📄 [`middleware/logger.js`](file:///D:/E-waste/backend/middleware/logger.js)
* **What it does:** Application-level middleware that logs every incoming HTTP request to the terminal console.
* **Main thing to remember:** Prints `[Timestamp] METHOD URL` (e.g. `[2026-10-23 23:00:15] GET /api/requests`) and calls `next()` so the request moves to the next handler.
* **How to answer in Viva:** 
  > *"Sir, `logger.js` is custom middleware that intercepts every request and logs its timestamp, HTTP method, and URL to the terminal for debugging."*

---

## 📂 4. Routes (`routes/`)

### 📄 [`routes/authRoutes.js`](file:///D:/E-waste/backend/routes/authRoutes.js)
* **What it does:** Defines the URL endpoints for user authentication.
* **Main thing to remember:** 
  * `POST /api/auth/register` ➔ Calls `authController.register`
  * `POST /api/auth/login` ➔ Calls `authController.login`
  * `GET  /api/auth/me` ➔ Protected with `authenticate`, calls `authController.getMe`
* **How to answer in Viva:** 
  > *"Sir, `authRoutes.js` maps URLs for user registration, user login, and token verification to their respective controller methods."*

---

### 📄 [`routes/requestRoutes.js`](file:///D:/E-waste/backend/routes/requestRoutes.js)
* **What it does:** Defines REST API endpoints for pickup requests with security guards.
* **Main thing to remember:** 
  * All routes use `router.use(authenticate)`.
  * `GET    /api/requests` ➔ Retrieves requests (Admin: all, Citizen: own)
  * `GET    /api/requests/:id` ➔ Retrieves a single request by ID
  * `POST   /api/requests` ➔ Creates a new pickup request
  * `PUT    /api/requests/:id` ➔ Updates request / changes status
  * `DELETE /api/requests/:id` ➔ Protected by `requireAdmin`, deletes a request
* **How to answer in Viva:** 
  > *"Sir, `requestRoutes.js` defines the CRUD endpoints for pickup requests and secures them so only authenticated users and admins can perform actions."*

---

### 📄 [`routes/pages.js`](file:///D:/E-waste/backend/routes/pages.js)
* **What it does:** Provides public informational API endpoints.
* **Main thing to remember:** 
  * `GET /` ➔ Returns welcome API message.
  * `GET /api/about` ➔ Returns project title and academic summary.
  * `GET /api/categories` ➔ Returns list of supported e-waste categories (e.g., Laptops, Phones, Batteries).
* **How to answer in Viva:** 
  > *"Sir, `pages.js` provides public informational endpoints like the supported e-waste categories and project overview details."*

---

## 📂 5. Controllers (`controllers/`)

### 📄 [`controllers/authController.js`](file:///D:/E-waste/backend/controllers/authController.js)
* **What it does:** Contains the business logic for registering users, logging in, and issuing JWT tokens.
* **Main thing to remember:** 
  1. Hashes passwords using `bcrypt.hash(password, 10)` so passwords are never stored in plain text.
  2. Compares passwords on login using `bcrypt.compare()`.
  3. Signs and returns a JWT token containing `{ id, email, role }` valid for 24 hours.
  4. Blocks public attempts to register with role `'admin'`.
* **How to answer in Viva:** 
  > *"Sir, `authController.js` handles user signup and login. It securely hashes passwords with bcrypt, verifies credentials, and issues signed JWT tokens."*

---

### 📄 [`controllers/requestController.js`](file:///D:/E-waste/backend/controllers/requestController.js)
* **What it does:** Manages the full lifecycle and business logic of pickup collection requests.
* **Main thing to remember:** 
  1. Role-based filtering: Admin gets all requests; Citizen gets only their own requests.
  2. Enforces ownership: Citizens cannot view, edit, or cancel another citizen's pickup.
  3. Sends proper HTTP status codes: `200` (OK), `201` (Created), `400` (Bad Request), `403` (Forbidden), `404` (Not Found).
* **How to answer in Viva:** 
  > *"Sir, `requestController.js` processes pickup requests, validates user data, checks whether the user is an Admin or Citizen, and calls the model to update the database."*

---

## 📂 6. Models (`models/`)

### 📄 [`models/userModel.js`](file:///D:/E-waste/backend/models/userModel.js)
* **What it does:** Performs direct SQL queries on the `users` table in MySQL.
* **Main thing to remember:** 
  1. Functions: `createUser`, `findUserByEmail`, `findUserById`.
  2. Uses prepared statements (`?` placeholders) with `db.execute()`.
  3. `findUserById` intentionally excludes the password column so sensitive hashes are not exposed.
* **How to answer in Viva:** 
  > *"Sir, `userModel.js` is the data model that executes SQL queries on the `users` table using prepared statements to prevent SQL Injection."*

---

### 📄 [`models/requestModel.js`](file:///D:/E-waste/backend/models/requestModel.js)
* **What it does:** Performs all CRUD SQL queries on the `collection_requests` table in MySQL.
* **Main thing to remember:** 
  1. Functions: `getAllRequests()`, `getRequestsByUserId(userId)`, `getRequestById(id)`, `createRequest(data)`, `updateStatus(id, newStatus)`, `deleteRequest(id)`.
  2. All SQL queries use `?` placeholders to safely insert data.
* **How to answer in Viva:** 
  > *"Sir, `requestModel.js` handles all database operations for pickup requests, including inserting new pickups, retrieving requests by user ID, and updating status."*

---

## 📂 7. Automated Testing

### 📄 [`test_complete_auth_suite.js`](file:///D:/E-waste/backend/test_complete_auth_suite.js)
* **What it does:** Automated backend test suite to verify APIs.
* **Main thing to remember:** Tests registration, citizen login, admin login, JWT verification, creating requests, unauthorized access rejection (401/403), and admin status updates.
* **How to answer in Viva:** 
  > *"Sir, `test_complete_auth_suite.js` is an automated test script that tests our authentication system, role permissions, and CRUD operations end-to-end."*

---

## 🎯 8. Quick 2-Line Viva Questions & Answers (Backend)

**Q1: What architectural pattern does the backend follow?**  
**A1:** It follows the **MVC (Model-View-Controller)** pattern where routes direct URLs, controllers contain business logic, and models run SQL queries.

**Q2: What is Middleware in Express?**  
**A2:** Middleware is a function that runs between the incoming request and the final controller to log info, parse bodies, or authenticate users (`req, res, next`).

**Q3: Why do you need `next()` in middleware?**  
**A3:** `next()` passes control to the next middleware or route handler in the chain; without it, the request would hang and never respond.

**Q4: How do you prevent SQL Injection attacks?**  
**A4:** By using parameterized queries with `?` placeholders via `mysql2/promise` prepared statements, treating input strictly as data rather than executable SQL.

**Q5: What is the purpose of `bcryptjs`?**  
**A5:** It hashes passwords with a cryptographic salt before storing them, ensuring plain-text passwords are never saved in the database.

**Q6: What is a JWT and how is it structured?**  
**A6:** A JSON Web Token is a compact token with three parts (Header, Payload, Signature) used for stateless user authentication.

**Q7: What is the difference between 401 Unauthorized and 403 Forbidden?**  
**A7:** 401 means the user is not logged in (missing/invalid token), while 403 means the user is logged in but lacks required permission (e.g., Citizen trying an Admin action).

**Q8: What is a MySQL Connection Pool?**  
**A8:** A pool maintains multiple active database connections that requests borrow and return, avoiding the overhead of creating a new connection every time.

**Q9: What is CORS and why is it needed?**  
**A9:** Cross-Origin Resource Sharing allows our React frontend on port 5173 to securely make API requests to our Express backend on port 5000.

**Q10: What is the purpose of `express.json()`?**  
**A10:** It is built-in middleware that parses incoming request bodies formatted as JSON and attaches the parsed data to `req.body`.
