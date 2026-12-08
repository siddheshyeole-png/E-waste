# EcoCycle - E-Waste Collection & Recycling Management System

EcoCycle is a full-stack web application that makes electronic-waste pickup requests easy to submit and manage. Citizens can create and track requests, cancel pending pickups, and sign in securely. Administrators can view all requests, update their status, and remove records.

The project uses a React and Vite frontend, an Express REST API backend, and a MySQL database. It is suitable for a Web Technologies or Computer Engineering academic practical and viva.

---

## Project Objectives

- Provide a simple platform for citizens to schedule e-waste collection.
- Store request and user information in a persistent MySQL database.
- Use authentication and role-based authorization.
- Separate citizen and administrator responsibilities.
- Demonstrate REST API, MVC, SQL, React state management, and CRUD concepts.
- Encourage responsible handling and recycling of electronic waste.

---

## Key Features

### Citizen Features

- Citizen account registration and login.
- JWT-based authenticated sessions.
- E-waste pickup request form with validation.
- Pickup ownership linked to the authenticated citizen.
- View only the citizen's own requests.
- Cancel a request only while it is in `Pending` status.
- Success and error feedback in the browser.

### Administrator Features

- Administrator login through environment-configured credentials.
- View all pickup requests.
- Search and filter requests.
- Update request details and status.
- Track pending, scheduled, and recycled records.
- Permanently delete requests.

### Supported Request Lifecycle

```text
Pending -> Approved/Scheduled -> Recycled
                 |
                 +-> Cancelled
```

The statuses used by the application include `Pending`, `Scheduled`, `Recycled`, and `Cancelled`. The administrator controller also permits other string statuses if supplied.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, JavaScript, Vite 8, Vanilla CSS |
| Backend | Node.js, Express.js 4 |
| Database | MySQL |
| Database driver | `mysql2/promise` |
| Authentication | JSON Web Tokens (`jsonwebtoken`) |
| Password security | `bcryptjs` |
| Environment configuration | `dotenv` |
| Cross-origin communication | `cors` |

---

## Architecture

EcoCycle uses a decoupled client-server architecture.

```text
React Frontend
      |
      | HTTP/JSON + Authorization: Bearer <JWT>
      v
Express REST API
      |
      | Routes -> Middleware -> Controllers -> Models
      v
MySQL Database
```

### Backend MVC Pattern

```text
requestRoutes/authRoutes
          |
          v
 authenticate middleware / requireAdmin middleware
          |
          v
 requestController / authController
          |
          v
 requestModel / userModel
          |
          v
 MySQL connection pool
```

- **Routes** map HTTP methods and URL paths to controller actions.
- **Middleware** verifies JWT tokens and administrator permissions.
- **Controllers** validate input and apply role-based business rules.
- **Models** execute parameterized SQL queries.
- **Database** persists users and pickup requests.

---

## Project Structure

```text
E-waste/
|-- backend/
|   |-- config/
|   |   `-- db.js                 # MySQL connection pool
|   |-- controllers/
|   |   |-- authController.js     # Registration, login, and profile
|   |   `-- requestController.js  # Pickup request business logic
|   |-- middleware/
|   |   |-- authMiddleware.js     # JWT and role authorization
|   |   `-- logger.js             # HTTP request logger
|   |-- models/
|   |   |-- userModel.js          # User database operations
|   |   `-- requestModel.js       # Pickup database operations
|   |-- routes/
|   |   |-- authRoutes.js         # /api/auth routes
|   |   |-- pages.js              # Public information routes
|   |   `-- requestRoutes.js      # /api/requests routes
|   |-- public/
|   |-- app.js                    # Express entry point
|   |-- test_complete_auth_suite.js
|   |-- .env.example
|   `-- package.json
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |   `-- style.css
|   |-- index.html
|   `-- package.json
|-- database/
|   |-- e_waste.sql
|   `-- migration_auth.sql
|-- EcoCycle_Project_Report.md
|-- EcoCycle_Project_Report.docx
|-- MYSQL_COMMANDS_VIVA.md
|-- VIVA_GUIDE.md
|-- README.md
`-- .gitignore
```

---

## Database Schema

### Database

The SQL scripts create and use `e_waste_db`.

### `users`

| Column | Type | Description |
|---|---|---|
| `id` | `INT AUTO_INCREMENT PRIMARY KEY` | Unique user ID |
| `name` | `VARCHAR(100) NOT NULL` | Citizen name |
| `email` | `VARCHAR(100) NOT NULL UNIQUE` | Login email |
| `password` | `VARCHAR(255) NOT NULL` | bcrypt password hash |
| `role` | `VARCHAR(20) NOT NULL DEFAULT 'citizen'` | Citizen or administrator |
| `created_at` | `TIMESTAMP` | Account creation time |

### `collection_requests`

| Column | Type | Description |
|---|---|---|
| `id` | `INT AUTO_INCREMENT PRIMARY KEY` | Unique pickup request ID |
| `user_id` | `INT NULL` | Owner citizen ID |
| `user_name` | `VARCHAR(100) NOT NULL` | Citizen name |
| `email` | `VARCHAR(100) NOT NULL` | Citizen email |
| `phone` | `VARCHAR(15) NOT NULL` | 10-digit mobile number |
| `category` | `VARCHAR(50) NOT NULL` | E-waste category |
| `item_name` | `VARCHAR(100) NOT NULL` | Device or item name |
| `quantity` | `INT NOT NULL DEFAULT 1` | Number of units |
| `address` | `TEXT NOT NULL` | Pickup address |
| `city` | `VARCHAR(50) NOT NULL` | Pickup city |
| `pickup_date` | `DATE NOT NULL` | Preferred pickup date |
| `time_slot` | `VARCHAR(50) NOT NULL` | Preferred pickup period |
| `status` | `VARCHAR(20) NOT NULL DEFAULT 'Pending'` | Request lifecycle status |
| `created_at` | `TIMESTAMP` | Submission timestamp |

The authentication migration also creates an index on `collection_requests.user_id` for faster citizen request queries.

---

## Installation and Setup

### Requirements

- Node.js and npm
- MySQL Server 8 or compatible
- A modern browser

### 1. Install the project

```powershell
cd D:\E-waste
```

Install backend dependencies:

```powershell
cd backend
npm install
```

Install frontend dependencies:

```powershell
cd ..\frontend
npm install
```

### 2. Create the database

Open MySQL Workbench or the MySQL CLI and run:

```sql
SOURCE D:/E-waste/database/e_waste.sql;
SOURCE D:/E-waste/database/migration_auth.sql;
```

The first script creates `e_waste_db`, creates `collection_requests`, and inserts sample records. The second script creates `users` and adds `user_id` to existing requests.

Using the MySQL CLI:

```powershell
mysql -u root -p
source D:/E-waste/database/e_waste.sql
source D:/E-waste/database/migration_auth.sql
```

### 3. Configure environment variables

Copy the template:

```powershell
copy .env.example .env
```

Run this command from `backend` or use `backend/.env.example` directly. Configure `backend/.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=e_waste_db
PORT=5000

JWT_SECRET=use_a_long_random_secret
JWT_EXPIRES_IN=24h

ADMIN_EMAIL=admin@ecocycle.org
ADMIN_PASSWORD=use_a_secure_admin_password
```

Do not commit `.env`. It is excluded by `.gitignore`.

### 4. Start the backend

```powershell
cd D:\E-waste\backend
npm start
```

Expected startup output:

```text
MySQL database connected successfully
E-Waste backend server running on port 5000
```

The backend runs at `http://localhost:5000`.

### 5. Start the frontend

Open a second terminal:

```powershell
cd D:\E-waste\frontend
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

---

## Administrator Setup

The administrator account is not stored in the `users` table. It is validated against `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`.

1. Set the administrator email and password in `.env`.
2. Restart the backend after changing `.env`.
3. Open the login page.
4. Select **Admin Access**.
5. Enter the configured administrator credentials.

Public registration always creates a citizen account and prevents public administrator-role assignment.

---

## REST API Reference

All request routes, except public authentication and informational routes, require:

```http
Authorization: Bearer <jwt-token>
```

### Public Routes

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | API health/welcome message |
| `GET` | `/api/about` | Project metadata |
| `GET` | `/api/categories` | Supported e-waste categories |
| `POST` | `/api/auth/register` | Register a citizen |
| `POST` | `/api/auth/login` | Citizen or administrator login |

### Authenticated Profile

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/auth/me` | Return authenticated user details |

### Pickup Request Routes

| Method | Endpoint | Authorization | Description |
|---|---|---|---|
| `GET` | `/api/requests` | Citizen/Admin | Admin: all requests; citizen: own requests |
| `GET` | `/api/requests/:id` | Citizen/Admin | Get a request with ownership enforcement |
| `POST` | `/api/requests` | Citizen/Admin | Create a pickup request |
| `PUT` | `/api/requests/:id` | Citizen/Admin | Citizen may cancel; admin may update |
| `DELETE` | `/api/requests/:id` | Admin only | Permanently delete a request |

### Registration Example

```json
{
  "name": "Ananya Sharma",
  "email": "ananya@example.com",
  "password": "strongPassword123"
}
```

### Pickup Request Example

```json
{
  "phone": "9876543210",
  "category": "Laptops",
  "item_name": "Dell Inspiron 15",
  "quantity": 1,
  "address": "Flat 402, Green Woods",
  "city": "Pune",
  "pickup_date": "2026-12-15",
  "time_slot": "Morning (9:00 AM - 12:00 PM)"
}
```

Citizen identity fields are derived from the verified JWT. `user_name` and `email` supplied in the request body are not used to override an authenticated citizen identity.

---

## Frontend Pages

| Page | Route Hash | Access |
|---|---|---|
| Home | `#home` | Public |
| Register | `#register` | Public, redirects logged-in users |
| Login | `#login` | Public, redirects logged-in users |
| Request Pickup | `#request-pickup` | Authenticated citizen or administrator |
| My Requests | `#my-requests` | Authenticated citizen |
| Admin Console | `#admin` | Administrator only |

The frontend uses state-based navigation rather than a separate router package. Navigation and authentication state are persisted in browser `localStorage`; the submitted-request success state uses `sessionStorage`.

---

## Security and Validation

- Passwords are hashed using bcrypt with 10 salt rounds.
- JWTs are signed with `JWT_SECRET` and verified on protected routes.
- Public self-registration cannot create an administrator account.
- SQL values are passed through `?` placeholders and prepared statements.
- Citizens are restricted to records where `user_id` matches their JWT identity.
- Citizens cannot change another citizen's request.
- Only pending citizen requests can be cancelled.
- Permanent deletion is restricted to administrators.
- Both client-side and server-side validation are present.
- `.env` and `node_modules` are excluded from Git.

---

## Testing

The backend includes `test_complete_auth_suite.js`. Run it only after MySQL and the backend are configured.

Before running tests, start the backend:

```powershell
cd D:\E-waste\backend
npm start
```

In another terminal, run:

```powershell
node test_complete_auth_suite.js
```

Build and lint the frontend:

```powershell
cd D:\E-waste\frontend
npm run build
npm run lint
```

Use MySQL Workbench or Postman to verify database persistence and protected API responses.

---

## Troubleshooting

### Backend cannot connect to MySQL

- Confirm MySQL Server is running.
- Confirm `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in `backend/.env`.
- Run both database SQL scripts.
- Ensure the MySQL user has permission to create and modify tables.

### Port already in use

Change `PORT=5000` in `backend/.env`, then update `API_URL` and `AUTH_URL` in `frontend/src/App.jsx` and the auth pages.

### CORS error

The backend accepts local origins on `localhost` and `127.0.0.1`. Use an allowed local frontend URL and ensure CORS middleware remains enabled.

### Login or session fails

- Confirm `JWT_SECRET` is set.
- Clear `ecocycle_token` and `ecocycle_user` from browser local storage.
- Restart the backend after modifying `.env`.
- Confirm the administrator credentials exactly match `.env`.

### Database migration is repeated

The authentication migration checks for existing tables, columns, and indexes before creating them. It is designed to be safely rerunnable.

---

## Viva Concepts

### What is REST?

REST is an architectural style for network applications. EcoCycle uses standard HTTP methods: `GET` to read, `POST` to create, `PUT` to update, and `DELETE` to remove resources.

### What is MVC?

MVC separates responsibilities:

- **Model:** database operations
- **View:** React user interface
- **Controller:** request validation and business logic

### What is a JWT?

A JWT is a signed, compact token used to authenticate a user across HTTP requests. EcoCycle stores it in browser local storage and sends it in the `Authorization` header.

### Why use bcrypt?

Plain-text passwords should never be stored. bcrypt creates a one-way password hash and includes salt, making dictionary and brute-force attacks more difficult.

### What is a prepared statement?

A prepared statement keeps SQL code separate from parameter values. EcoCycle uses `?` placeholders, so submitted values are treated as data rather than executable SQL.

### What is a connection pool?

A connection pool maintains reusable MySQL connections. This avoids creating and closing a new connection for every API request.

### What is role-based access control?

Role-based access control gives different privileges to users according to their role. Citizens manage their own requests, while administrators manage all requests and can delete records.

### Why use React state?

React state stores dynamic UI data and automatically re-renders components when values change. EcoCycle lifts shared request and authentication state to `App.jsx`.

### What is CORS?

CORS is a browser security policy that controls whether one origin may call another. EcoCycle enables local frontend origins to access the Express backend.

---

## Documentation

- [Viva Guide](D:/E-waste/VIVA_GUIDE.md)
- [MySQL Commands Viva Guide](D:/E-waste/MYSQL_COMMANDS_VIVA.md)
- [Project Report](D:/E-waste/EcoCycle_Project_Report.md)
