// backend/routes/authRoutes.js
// Express Router defining authentication endpoints
//
// Viva Tip: express.Router() groups related API routes together in modular files.
// When mounted in app.js under '/api/auth', these endpoints become /api/auth/register,
// /api/auth/login, and /api/auth/me.

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');

// POST /api/auth/register - Citizen self-registration (Public)
router.post('/register', authController.register);

// POST /api/auth/login - Citizen / Administrator login (Public)
router.post('/login', authController.login);

// GET /api/auth/me - Validate current session token and fetch profile
// Viva Tip: Notice 'authenticate' middleware is passed as the second argument.
// It runs before authController.getMe to guarantee only logged-in users access it.
router.get('/me', authenticate, authController.getMe);

module.exports = router;

