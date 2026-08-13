const express = require("express");
const router = express.Router();
const db = require("../db");

// ==========================================
// GET ATTENDANCE
// ==========================================

router.get("/", async (req, res) => {
  try {

    const [rows] = await db.query(`
      SELECT
        id,
        student_id,
        name,
        className,
        time,
        date
      FROM attendance
      ORDER BY id DESC
    `);

    res.json(rows);

  } catch (error) {

    console.error("GET ATTENDANCE ERROR:", error);

    res.status(500).json({
      message: "Failed to load attendance"
    });

  }
});


// ==========================================
// SCAN QR AND SAVE ATTENDANCE
// ==========================================

router.post("/", async (req, res) => {

  try {

    const { qrValue } = req.body;

    if (!qrValue) {
      return res.status(400).json({
        message: "QR value is required"
      });
    }

    console.log("QR RECEIVED:", qrValue);


    // ======================================
    // READ STUDENT ID FROM QR
    // ======================================

    let qrData;

    try {

      qrData = JSON.parse(qrValue);

    } catch (error) {

      return res.status(400).json({
        message: "Invalid QR code format"
      });

    }


    const studentId = qrData.studentId;

    if (!studentId) {

      return res.status(404).json({
        message: "This QR code does not contain a student ID."
      });

    }


    console.log("STUDENT ID:", studentId);


    // ======================================
    // FIND STUDENT
    // ======================================

    const [students] = await db.query(
      `
      SELECT
        id,
        name,
        className,
        qr
      FROM students
      WHERE id = ?
      LIMIT 1
      `,
      [studentId]
    );


    if (students.length === 0) {

      return res.status(404).json({
        message:
          "This QR code is not registered to a student."
      });

    }


    const student = students[0];


    // ======================================
    // CHECK IF ALREADY PRESENT TODAY
    // ======================================

    const [existing] = await db.query(
      `
      SELECT id
      FROM attendance
      WHERE student_id = ?
      AND date = CURDATE()
      LIMIT 1
      `,
      [student.id]
    );


    if (existing.length > 0) {

      return res.status(409).json({
        message:
          `${student.name} is already marked present today.`
      });

    }


    // ======================================
    // SAVE ATTENDANCE
    // ======================================

    const [result] = await db.query(
      `
      INSERT INTO attendance
      (student_id, name, className, time, date)
      VALUES (?, ?, ?, NOW(), CURDATE())
      `,
      [
        student.id,
        student.name,
        student.className
      ]
    );


    // ======================================
    // SUCCESS
    // ======================================

    res.status(201).json({

      message:
        `${student.name} marked present successfully.`,

      attendance: {
        id: result.insertId,
        student_id: student.id,
        name: student.name,
        className: student.className,
        time: new Date()
      }

    });

  } catch (error) {

    console.error(
      "SAVE ATTENDANCE ERROR:",
      error
    );

    res.status(500).json({
      message: "Failed to save attendance"
    });

  }

});


module.exports = router;