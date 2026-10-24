// backend/middleware/authMiddleware.js
// Authentication & Role-Based Authorization Middleware using JSON Web Tokens (JWT)
//
// Viva Tip: Middleware in Express intercepts incoming HTTP requests before they
// reach the route controllers. It either validates the request and calls next(),
// or rejects it early with an error status (like 401 or 403).

const jwt = require('jsonwebtoken');

// 1. Authenticate Middleware: Verifies the JWT token from the Authorization header
// Used on protected routes like submitting a pickup or viewing personal requests.
const authenticate = (req, res, next) => {
  // Read Authorization header sent by the frontend (format: "Bearer <token>")
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Authentication required. Please log in to continue.'
    });
  }

  // Extract just the token string after the "Bearer " prefix
  const token = authHeader.split(' ')[1];

  try {
    // jwt.verify checks if the token signature is valid and not expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach authenticated identity to req.user (id, name, email, role)
    // Downstream controllers can now access req.user to know who is logged in
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      error: 'Invalid or expired authentication token. Please log in again.'
    });
  }
};

// 2. Role-Based Authorization Middleware: Restricts access to specific roles
// Higher-order function: takes an allowed role (e.g. 'admin') and returns a middleware function.
const requireRole = (allowedRole) => {
  return (req, res, next) => {
    // Must pass through authenticate() first so req.user is set
    if (!req.user) {
      return res.status(401).json({
        error: 'Authentication required'
      });
    }

    // HTTP 403 Forbidden: User is authenticated, but lacks the necessary privileges
    if (req.user.role !== allowedRole) {
      return res.status(403).json({
        error: `Access forbidden: this action requires ${allowedRole} privileges.`
      });
    }

    next();
  };
};

// Helper shortcut for admin-only endpoints (e.g., viewing all user requests or changing status)
const requireAdmin = requireRole('admin');

module.exports = {
  authenticate,
  requireRole,
  requireAdmin
};

