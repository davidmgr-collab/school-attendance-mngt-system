
const express = require("express");
const db = require("../db.js");

const {
  authenticateToken
} = require("../middleware/auth.js");

const router = express.Router();


// ==========================================================
// ADMIN DASHBOARD
// ==========================================================
// GET /dashboard
//
// Shows statistics for ALL students.
// Keep this route for the Admin Dashboard.
// ==========================================================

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
      // PRESENT TODAY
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
      // ABSENT TODAY
      // ==========================================

      const absent =
        Math.max(total - present, 0);

      // ==========================================
      // PERCENTAGE
      // ==========================================

      const percentage =
        total > 0
          ? Math.round((present / total) * 100)
          : 0;

      // ==========================================
      // RESPONSE
      // ==========================================

      res.json({
        total,
        present,
        absent,
        percentage
      });

    } catch (error) {

      console.error(
        "ADMIN DASHBOARD ERROR:",
        error
      );

      res.status(500).json({
        message: "Failed to load dashboard",
        error: error.message
      });

    }

  }
);


// ==========================================================
// USER DASHBOARD
// ==========================================================
// GET /dashboard/user
//
// Shows attendance information for the logged-in user.
// ==========================================================

router.get(
  "/user",
  authenticateToken,
  async (req, res) => {

    try {

      // ==========================================
      // CHECK AUTHENTICATED USER
      // ==========================================

      if (!req.user) {

        return res.status(401).json({
          message: "User is not authenticated"
        });

      }


      // ==========================================
      // GET USER ID
      // ==========================================

      const userId =
        req.user.id;


      // ==========================================
      // GET USER FROM DATABASE
      // ==========================================

      const [users] = await db.query(
        `
        SELECT
          id,
          name,
          username,
          role
        FROM users
        WHERE id = ?
        `,
        [userId]
      );


      // ==========================================
      // USER NOT FOUND
      // ==========================================

      if (users.length === 0) {

        return res.status(404).json({
          message: "User not found"
        });

      }


      const user = users[0];


      // ==================================================
      // FIND STUDENT USING USERNAME
      // ==================================================
      //
      // We try username first.
      //
      // If username is not the student's name,
      // we also try user's name.
      //
      // ==================================================

      const [students] = await db.query(
        `
        SELECT
          id,
          name,
          class,
          qr
        FROM students
        WHERE name = ?
           OR name = ?
        LIMIT 1
        `,
        [
          user.username,
          user.name
        ]
      );


      // ==================================================
      // STUDENT NOT FOUND
      // ==================================================

      if (students.length === 0) {

        return res.json({

          user: {
            id: user.id,
            name: user.name,
            username: user.username,
            role: user.role
          },

          student: null,

          total: 0,
          present: 0,
          absent: 0,
          percentage: 0,

          message:
            "No student record is connected to this user."

        });

      }


      const student = students[0];


      // ==================================================
      // TOTAL ATTENDANCE RECORDS
      // ==================================================

      const [totalAttendance] =
        await db.query(
          `
          SELECT COUNT(*) AS total
          FROM attendance
          WHERE student_id = ?
          `,
          [student.id]
        );


      // ==================================================
      // PRESENT ATTENDANCE
      // ==================================================
      //
      // Every record in the attendance table represents
      // a successful attendance scan.
      //
      // ==================================================

      const [presentAttendance] =
        await db.query(
          `
          SELECT COUNT(*) AS present
          FROM attendance
          WHERE student_id = ?
          `,
          [student.id]
        );


      const total =
        Number(totalAttendance[0].total);

      const present =
        Number(presentAttendance[0].present);


      // ==================================================
      // CHECK WHETHER USER IS PRESENT TODAY
      // ==================================================

      const [todayAttendance] =
        await db.query(
          `
          SELECT COUNT(*) AS today
          FROM attendance
          WHERE student_id = ?
          AND DATE(time) = CURDATE()
          `,
          [student.id]
        );


      const presentToday =
        Number(todayAttendance[0].today);


      // ==================================================
      // ATTENDANCE PERCENTAGE
      // ==================================================
      //
      // Since your attendance table stores successful
      // attendance scans, percentage here represents:
      //
      // attendance records / expected records
      //
      // For now we use the available attendance records.
      //
      // ==================================================

      let percentage = 0;

      if (total > 0) {

        percentage = 100;

      }


      // ==================================================
      // ABSENT
      // ==================================================
      //
      // Your current attendance table does not contain
      // explicit "absent" records.
      //
      // Therefore we cannot calculate historical absence
      // correctly without a school-days/attendance-session
      // table.
      //
      // For now:
      // 0 = no explicit absence record.
      //
      // ==================================================

      const absent = 0;


      // ==================================================
      // RESPONSE
      // ==================================================

      res.json({

        user: {

          id: user.id,

          name: user.name,

          username: user.username,

          role: user.role

        },

        student: {

          id: student.id,

          name: student.name,

          class: student.class,

          qr: student.qr

        },

        total,

        present,

        absent,

        presentToday,

        percentage

      });

    } catch (error) {

      console.error(
        "USER DASHBOARD ERROR:",
        error
      );

      res.status(500).json({

        message:
          "Failed to load user dashboard",

        error:
          error.message

      });

    }

  }
);


// ==========================================================
// EXPORT
// ==========================================================

module.exports = router;
