const express = require("express");
const bcrypt = require("bcrypt");

const router = express.Router();
const db = require("../db");

// ==========================================
// GET ALL USERS
// ==========================================

router.get("/", async (req, res) => {
  try {
    const [users] = await db.query(`
      SELECT
        id,
        name,
        username,
        role,
        created_at
      FROM users
      ORDER BY id DESC
    `);

    res.json(users);

  } catch (error) {
    console.error("GET USERS ERROR:", error);

    res.status(500).json({
      message: error.message || "Failed to load users"
    });
  }
});


// ==========================================
// CREATE USER
// ==========================================

router.post("/", async (req, res) => {
  try {
    console.log("CREATE USER BODY:", req.body);

    const {
      name,
      username,
      password,
      role
    } = req.body;

    // Validate fields
    if (!name || !username || !password || !role) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Validate role
    if (role !== "admin" && role !== "user") {
      return res.status(400).json({
        message: "Invalid role"
      });
    }

    // Check username
    const [existingUsers] = await db.query(
      `
      SELECT id
      FROM users
      WHERE username = ?
      LIMIT 1
      `,
      [username.trim()]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        message: "Username already exists"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // Insert user
    const [result] = await db.query(
      `
      INSERT INTO users
      (
        name,
        username,
        password,
        role
      )
      VALUES (?, ?, ?, ?)
      `,
      [
        name.trim(),
        username.trim(),
        hashedPassword,
        role
      ]
    );

    res.status(201).json({
      message: "User created successfully",

      user: {
        id: result.insertId,
        name: name.trim(),
        username: username.trim(),
        role
      }
    });

  } catch (error) {
    console.error("CREATE USER ERROR:", error);

    res.status(500).json({
      message: error.message || "Failed to create user"
    });
  }
});


// ==========================================
// DELETE USER
// ==========================================

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      `
      DELETE FROM users
      WHERE id = ?
      `,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "User deleted successfully"
    });

  } catch (error) {
    console.error("DELETE USER ERROR:", error);

    res.status(500).json({
      message: error.message || "Failed to delete user"
    });
  }
});

module.exports = router;