# 📘 EcoCycle Frontend — Viva Cheat Sheet & File Guide

A quick, beginner-friendly guide explaining what every frontend file does, the main thing to remember, and exactly how to answer the examiner during viva.

---

## 📂 1. Root & Configuration Files

### 📄 [`index.html`](file:///D:/E-waste/frontend/index.html)
* **What it does:** The single HTML page of the entire application (Single Page Application - SPA).
* **Main thing to remember:** It has `<div id="root"></div>` where React injects all the components, and loads `/src/main.jsx`.
* **How to answer in Viva:** 
  > *"Sir, `index.html` is the only HTML file in our project. React renders the whole application inside `<div id="root">` using `/src/main.jsx`."*

---

### 📄 [`package.json`](file:///D:/E-waste/frontend/package.json)
* **What it does:** The project manifest file that lists project dependencies and scripts.
* **Main thing to remember:** Uses `react` (v19), `react-dom`, and build tool `vite`. Commands: `npm run dev` (starts dev server on port 5173) and `npm run build` (builds for production).
* **How to answer in Viva:** 
  > *"Sir, `package.json` holds all project dependencies like React 19 and Vite, and scripts like `npm run dev` to start the frontend server."*

---

### 📄 [`vite.config.js`](file:///D:/E-waste/frontend/vite.config.js)
* **What it does:** Configuration file for Vite (the modern, fast build tool and bundler).
* **Main thing to remember:** Configures the React plugin (`@vitejs/plugin-react`) and sets the dev server to run on port `5173` with host `0.0.0.0`.
* **How to answer in Viva:** 
  > *"Sir, `vite.config.js` configures our Vite development server, enabling the React plugin and setting the frontend port to 5173."*

---

## 📂 2. Core Source Files (`src/`)

### 📄 [`src/main.jsx`](file:///D:/E-waste/frontend/src/main.jsx)
* **What it does:** The JavaScript entry point of the React app.
* **Main thing to remember:** Uses `createRoot(document.getElementById('root'))` to mount the root `<App />` component into the DOM.
* **How to answer in Viva:** 
  > *"Sir, `main.jsx` is the starting point of our React code. It grabs the `root` div from `index.html` and renders `<App />` inside it."*

---

### 📄 [`src/App.jsx`](file:///D:/E-waste/frontend/src/App.jsx)
* **What it does:** The parent/brain component of the frontend.
* **Main thing to remember:** 
  1. Manages page routing via `currentPage` state (`'home'`, `'request-pickup'`, `'my-requests'`, `'admin'`, `'login'`, `'register'`).
  2. Manages authentication state (`currentUser`, `authToken`) stored in `localStorage`.
  3. Uses **State Lifting**: holds the `requests` array and passes data/handlers down to child pages as props.
  4. Makes API calls to backend: `http://localhost:5000/api/requests` and `http://localhost:5000/api/auth`.
* **How to answer in Viva:** 
  > *"Sir, `App.jsx` is the central component. It controls navigation between pages, keeps user login state, stores all pickup requests, and talks to the backend REST APIs."*

---

### 📄 [`src/style.css`](file:///D:/E-waste/frontend/src/style.css)
* **What it does:** The single global stylesheet containing all CSS styling for the entire frontend (Vanilla CSS, no frameworks).
* **Main thing to remember:** Uses CSS variables at `:root` (e.g., `--color-primary: #10b981`) for easy theme/color changes, flexbox, CSS grid, and media queries for mobile responsiveness.
* **How to answer in Viva:** 
  > *"Sir, `style.css` contains all our custom CSS. We used CSS variables for colors so we can change the whole theme from one place without any heavy external CSS framework."*

---

## 📂 3. Reusable Components (`src/components/`)

### 📄 [`src/components/Navbar.jsx`](file:///D:/E-waste/frontend/src/components/Navbar.jsx)
* **What it does:** Top navigation bar displayed across all pages.
* **Main thing to remember:** Role-based navigation — shows different links depending on whether the user is logged out, a **Citizen** (shows *Request Pickup*, *My Requests*), or an **Admin** (shows *Admin Portal*). Also includes mobile menu toggle and logout button.
* **How to answer in Viva:** 
  > *"Sir, `Navbar.jsx` provides navigation links and checks the user's role to show Citizen links or Admin links accordingly."*

---

### 📄 [`src/components/Footer.jsx`](file:///D:/E-waste/frontend/src/components/Footer.jsx)
* **What it does:** Bottom footer displayed across all pages.
* **Main thing to remember:** Contains quick navigation links (using `onNavigate`), project branding, accepted e-waste categories, and campus guidelines.
* **How to answer in Viva:** 
  > *"Sir, `Footer.jsx` is a reusable footer component displaying site links, e-waste guidelines, and project copyright info."*

---

### 📄 [`src/components/Button.jsx`](file:///D:/E-waste/frontend/src/components/Button.jsx)
* **What it does:** A reusable custom button component.
* **Main thing to remember:** Accepts props like `variant` (`'primary'`, `'secondary'`, `'danger'`), `icon`, `onClick`, `disabled`, and `children` to ensure buttons look consistent across the entire app.
* **How to answer in Viva:** 
  > *"Sir, `Button.jsx` is a reusable button component so we don't have to rewrite button styles repeatedly; we just pass variant and click handler props."*

---

### 📄 [`src/components/StatusBadge.jsx`](file:///D:/E-waste/frontend/src/components/StatusBadge.jsx)
* **What it does:** Displays a color-coded status pill with a dot indicator.
* **Main thing to remember:** Takes `status` prop (e.g., *Pending*, *Approved*, *In Transit*, *Completed*, *Cancelled*) and adds a dynamic CSS class `status-${statusKey}` (Yellow for Pending, Blue for Approved, Green for Completed, Red for Cancelled).
* **How to answer in Viva:** 
  > *"Sir, `StatusBadge.jsx` is a small UI badge that colors each request status dynamically using CSS classes like `status-pending` or `status-completed`."*

---

## 📂 4. Pages (`src/pages/`)

### 📄 [`src/pages/Home.jsx`](file:///D:/E-waste/frontend/src/pages/Home.jsx)
* **What it does:** The landing page / homepage of EcoCycle.
* **Main thing to remember:** Has hero section with call-to-action buttons ("Book Pickup", "Track Request"), dynamic statistics counters (items recycled, CO₂ saved), how-it-works process steps, and accepted e-waste categories.
* **How to answer in Viva:** 
  > *"Sir, `Home.jsx` is our landing page that introduces the EcoCycle mission, shows recycling impact statistics, and guides citizens to book a pickup."*

---

### 📄 [`src/pages/RequestPickup.jsx`](file:///D:/E-waste/frontend/src/pages/RequestPickup.jsx)
* **What it does:** The pickup booking form for citizens.
* **Main thing to remember:** 
  1. Contains form inputs: item name, category (e.g., Computing, Batteries, Appliances), quantity, address, city, pickup date, time slot, and notes.
  2. Performs client-side validation (ensures fields are not empty and quantity > 0).
  3. Sends the submitted data to `App.jsx` which fires `POST /api/requests` to MySQL database.
* **How to answer in Viva:** 
  > *"Sir, `RequestPickup.jsx` is the form where citizens submit e-waste collection requests with item details, address, and scheduled date-time."*

---

### 📄 [`src/pages/MyRequests.jsx`](file:///D:/E-waste/frontend/src/pages/MyRequests.jsx)
* **What it does:** Citizen dashboard to view and track their submitted requests.
* **Main thing to remember:** 
  1. Filters and displays only requests belonging to the logged-in citizen (`user_id`).
  2. Shows real-time request status with `StatusBadge`.
  3. Allows citizens to cancel/delete their pending requests (`DELETE /api/requests/:id`).
* **How to answer in Viva:** 
  > *"Sir, `MyRequests.jsx` lets logged-in citizens track the status of their pickups (Pending, Approved, Completed) and cancel pending requests."*

---

### 📄 [`src/pages/Admin.jsx`](file:///D:/E-waste/frontend/src/pages/Admin.jsx)
* **What it does:** Admin management dashboard.
* **Main thing to remember:** 
  1. Protected view — only accessible when `currentUser.role === 'admin'`.
  2. Shows summary metrics (Total Requests, Pending, Approved, Completed).
  3. Displays a searchable/filterable table of all requests from all users.
  4. Allows admin to update request status (Pending → Approved → Completed) via `PUT /api/requests/:id`.
* **How to answer in Viva:** 
  > *"Sir, `Admin.jsx` is the admin dashboard where authorities view all collection requests and update their lifecycle status from Pending to Completed."*

---

### 📄 [`src/pages/Login.jsx`](file:///D:/E-waste/frontend/src/pages/Login.jsx)
* **What it does:** User and Admin login page.
* **Main thing to remember:** 
  1. Collects email and password, sends `POST /api/auth/login`.
  2. On success, receives a JWT token and user info, stores them in `localStorage`, updates `currentUser` state, and redirects to Home or Admin.
* **How to answer in Viva:** 
  > *"Sir, `Login.jsx` authenticates users with email and password via the backend JWT API and saves the token in `localStorage`."*

---

### 📄 [`src/pages/Register.jsx`](file:///D:/E-waste/frontend/src/pages/Register.jsx)
* **What it does:** New user signup / registration page.
* **Main thing to remember:** 
  1. Form inputs: Name, Email, Password, Phone, Address, City.
  2. Sends `POST /api/auth/register` (passwords get securely hashed by `bcrypt` on the backend).
  3. Automatically logs the new user in or redirects to Login upon successful creation.
* **How to answer in Viva:** 
  > *"Sir, `Register.jsx` allows new citizens to create an account by sending their details to `/api/auth/register`."*

---

## 🎯 5. Quick 2-Line Viva Questions & Answers (Frontend)

**Q1: What is a Single Page Application (SPA)?**  
**A1:** An SPA loads only one HTML page (`index.html`) and dynamically updates the UI using JavaScript without reloading the whole page.

**Q2: What is the difference between Props and State in React?**  
**A2:** State is internal data managed *inside* a component (`useState`), while Props are read-only data passed *from parent to child* component.

**Q3: What is "State Lifting" and where do you use it?**  
**A3:** Moving shared state up to the nearest common parent (`App.jsx`) so multiple sibling components (`RequestPickup`, `Admin`, `MyRequests`) can access and update it.

**Q4: How does navigation work without React Router?**  
**A4:** We use custom state-based routing in `App.jsx` with `currentPage` state (`'home'`, `'admin'`, etc.) and synchronize it with `window.location.hash`.

**Q5: How does the frontend communicate with the backend?**  
**A5:** Using the standard JavaScript `fetch()` API with HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) sending and receiving JSON data.

**Q6: Where is user login state saved after refreshing the page?**  
**A6:** In the browser's `localStorage` (`ecocycle_token` and `ecocycle_user`), which `App.jsx` reads when the app first loads.

**Q7: What is the purpose of `useEffect` in `App.jsx`?**  
**A7:** `useEffect` runs side-effects like fetching all requests from the backend API when the component first mounts or when authentication changes.

**Q8: Why do we use Vite instead of Create React App?**  
**A8:** Vite uses native ES modules in the browser, providing instant server startup and much faster Hot Module Replacement (HMR).

**Q9: How do you change the primary color of the whole website?**  
**A9:** Open `src/style.css` and change the `--color-primary` CSS variable under the `:root` selector.

**Q10: What is the purpose of `StatusBadge.jsx`?**  
**A10:** It is a reusable component that displays the status of a request with a specific color (e.g., yellow for Pending, green for Completed).
