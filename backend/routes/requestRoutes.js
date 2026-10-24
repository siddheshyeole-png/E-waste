// backend/routes/requestRoutes.js
// Express Router defining REST endpoints for collection requests with authentication guards
//
// Viva Tip: This file defines a RESTful API for collection requests.
// REST convention maps HTTP verbs to actions:
// GET = Read, POST = Create, PUT = Update, DELETE = Delete.

const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');
const { authenticate, requireAdmin } = require('../middleware/authMiddleware');

// Router-level middleware: applies authenticate() to EVERY route defined below.
// Any request missing a valid Bearer token is rejected before reaching controller logic.
router.use(authenticate);

// GET /api/requests - Retrieve collection requests (Admin: all, Citizen: own)
router.get('/', requestController.getAllRequests);

// GET /api/requests/:id - Retrieve single request by route parameter :id (req.params.id)
router.get('/:id', requestController.getRequestById);

// POST /api/requests - Create new collection request (derives citizen identity from token)
router.post('/', requestController.createRequest);

// PUT /api/requests/:id - Update request (Admin: all fields, Citizen: cancellation if Pending)
router.put('/:id', requestController.updateRequest);

// DELETE /api/requests/:id - Delete request (strictly guarded by requireAdmin middleware)
// Viva Tip: Multiple middleware can be chained: first router.use(authenticate) verifies the token,
// then requireAdmin checks if user.role === 'admin' before deleteRequest is invoked.
router.delete('/:id', requireAdmin, requestController.deleteRequest);

module.exports = router;

