const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const authRoutes = require("./routes/auth.js");
const studentRoutes = require("./routes/students.js");
const attendanceRoutes = require("./routes/attendance.js");
const dashboardRoutes = require("./routes/dashboard.js");
const userRoutes = require("./routes/users.js");

dotenv.config();

const app = express();

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

// ==========================================
// TEST
// ==========================================

app.get("/", (req, res) => {
  res.json({
    message: "Attendance API is working",
  });
});

// ==========================================
// ROUTES
// ==========================================

app.use("/auth", authRoutes);

app.use("/students", studentRoutes);

app.use("/attendance", attendanceRoutes);

app.use("/dashboard", dashboardRoutes);

app.use("/users", userRoutes);

// ==========================================
// 404 HANDLER
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.originalUrl,
  });
});

// ==========================================
// ERROR HANDLER
// ==========================================

app.use((err, req, res, next) => {
  console.error("SERVER ERROR:", err);

  res.status(500).json({
    message: "Internal server error",
    error: err.message,
  });
});

// ==========================================
// SERVER
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});