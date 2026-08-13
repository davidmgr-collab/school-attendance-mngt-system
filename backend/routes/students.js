const express = require("express");
const QRCode = require("qrcode");

const router = express.Router();
const db = require("../db");

// ======================================
// GET ALL STUDENTS
// GET /students
// ======================================

router.get("/", async (req, res) => {
  try {
    const [students] = await db.query(
      "SELECT * FROM students ORDER BY id DESC"
    );

    res.json(students);

  } catch (error) {
    console.error("GET STUDENTS ERROR:", error);

    res.status(500).json({
      message: "Failed to load students",
      error: error.message,
    });
  }
});

// ======================================
// ADD STUDENT
// POST /students
// ======================================

router.post("/", async (req, res) => {
  try {
    const { name, className } = req.body;

    if (!name || !className) {
      return res.status(400).json({
        message: "Name and class are required",
      });
    }

    // 1. Add student first
    const [result] = await db.query(
      "INSERT INTO students (name, className) VALUES (?, ?)",
      [name, className]
    );

    const studentId = result.insertId;

    // 2. Create QR data
    const qrData = JSON.stringify({
      studentId: studentId,
    });

    // 3. Generate QR code
    const qr = await QRCode.toDataURL(qrData);

    // 4. Save QR code in MySQL
    await db.query(
      "UPDATE students SET qr = ? WHERE id = ?",
      [qr, studentId]
    );

    // 5. Send response
    res.status(201).json({
      message: "Student added and QR generated successfully",

      student: {
        id: studentId,
        name: name,
        className: className,
        qr: qr,
      },
    });

  } catch (error) {
    console.error("ADD STUDENT ERROR:", error);

    res.status(500).json({
      message: "Failed to add student",
      error: error.message,
    });
  }
});

// ======================================
// UPDATE STUDENT
// PUT /students/:id
// ======================================

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, className } = req.body;

    if (!name || !className) {
      return res.status(400).json({
        message: "Name and class are required",
      });
    }

    const [result] = await db.query(
      "UPDATE students SET name = ?, className = ? WHERE id = ?",
      [name, className, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.json({
      message: "Student updated successfully",
    });

  } catch (error) {
    console.error("UPDATE STUDENT ERROR:", error);

    res.status(500).json({
      message: "Failed to update student",
      error: error.message,
    });
  }
});

// ======================================
// DELETE STUDENT
// DELETE /students/:id
// ======================================

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      "DELETE FROM students WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.json({
      message: "Student deleted successfully",
    });

  } catch (error) {
    console.error("DELETE STUDENT ERROR:", error);

    res.status(500).json({
      message: "Failed to delete student",
      error: error.message,
    });
  }
});

module.exports = router;