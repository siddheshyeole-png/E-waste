// backend/middleware/logger.js
// Custom logging middleware to track incoming HTTP requests
//
// Viva Tip: This is an application-level middleware mounted in app.js via app.use(logger).
// For every incoming HTTP request, it logs the current time, method (GET, POST, etc.),
// and URL path to the console, making it easy to monitor and debug API traffic during testing.

const logger = (req, res, next) => {
  // Format current timestamp as YYYY-MM-DD HH:MM:SS
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  const timestamp = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

  // Print timestamp, HTTP method (GET, POST, etc.) and requested URL
  console.log(`[${timestamp}] ${req.method} ${req.url}`);

  // CRITICAL: next() passes control to the next middleware function or route handler in the stack.
  // If next() is omitted, the request will hang indefinitely and the client will never receive a response.
  next();
};

module.exports = logger;

