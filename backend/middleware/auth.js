const jwt = require("jsonwebtoken");


// ==========================================
// AUTHENTICATE TOKEN
// ==========================================

function authenticateToken(req, res, next) {

  const authHeader = req.headers.authorization;

  // No Authorization header
  if (!authHeader) {
    return res.status(401).json({
      message: "Authentication required"
    });
  }

  // Expected:
  // Authorization: Bearer TOKEN
  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({
      message: "Invalid authorization format"
    });
  }

  const token = parts[1];

  if (!token) {
    return res.status(401).json({
      message: "Token missing"
    });
  }

  try {

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "attendance_secret"
    );

    // Save logged-in user
    req.user = decoded;

    // Continue to the requested route
    next();

  } catch (error) {

    console.error("AUTH ERROR:", error.message);

    return res.status(403).json({
      message: "Invalid or expired token"
    });

  }
}


// ==========================================
// ADMIN ONLY
// ==========================================

function requireAdmin(req, res, next) {

  // Make sure authentication happened first
  if (!req.user) {
    return res.status(401).json({
      message: "Authentication required"
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access required"
    });
  }

  next();
}


// ==========================================
// EXPORT
// ==========================================

module.exports = {
  authenticateToken,
  requireAdmin
};