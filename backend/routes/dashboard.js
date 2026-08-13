const express = require("express");
const db = require("../db.js");

const {
  authenticateToken
} = require("../middleware/auth.js");

const router = express.Router();

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

router.get(
  "/",
  authenticateToken,
  async (req, res) => {
    try {

      // ==========================================
      // TOTAL STUDENTS
      // ==========================================

      const [totalResult] = await db.query(`
        SELECT COUNT(*) AS total
        FROM students
      `);

      // ==========================================
      // STUDENTS PRESENT TODAY
      // ==========================================

      const [presentResult] = await db.query(`
        SELECT COUNT(DISTINCT student_id) AS present
        FROM attendance
        WHERE DATE(time) = CURDATE()
      `);

      const total =
        Number(totalResult[0].total);

      const present =
        Number(presentResult[0].present);

      // ==========================================
      // ABSENT
      // ==========================================

      const absent =
        Math.max(total - present, 0);

      // ==========================================
      // ATTENDANCE PERCENTAGE
      // ==========================================

      const percentage =
        total > 0
          ? Math.round(
              (present / total) * 100
            )
          : 0;

      // ==========================================
      // SEND DATA
      // ==========================================

      res.json({
        total,
        present,
        absent,
        percentage
      });

    } catch (error) {

      console.error(
        "DASHBOARD ERROR:",
        error
      );

      res.status(500).json({
        message:
          "Failed to load dashboard",
        error: error.message
      });

    }
  }
);

// ==========================================
// EXPORT
// ==========================================

module.exports = router;