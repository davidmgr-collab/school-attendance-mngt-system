// const express = require("express");
// const db = require("../db.js");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// const router = express.Router();


// // ==========================================
// // LOGIN
// // ==========================================

// router.post("/login", async (req, res) => {

//   try {

//     const { username, password } = req.body;

//     if (!username || !password) {

//       return res.status(400).json({
//         message: "Username and password are required"
//       });

//     }


//     // Find user
//     const [users] = await db.query(
//       "SELECT * FROM users WHERE username = ? LIMIT 1",
//       [username]
//     );


//     if (users.length === 0) {

//       return res.status(401).json({
//         message: "Invalid username or password"
//       });

//     }


//     const user = users[0];


//     // Check password
//     const passwordCorrect = await bcrypt.compare(
//       password,
//       user.password
//     );


//     if (!passwordCorrect) {

//       return res.status(401).json({
//         message: "Invalid username or password"
//       });

//     }


//     // Create JWT
//     const token = jwt.sign(
//       {
//         id: user.id,
//         name: user.name,
//         username: user.username,
//         role: user.role
//       },

//       process.env.JWT_SECRET || "attendance_secret",

//       {
//         expiresIn: "1d"
//       }
//     );


//     // Send response
//     res.json({

//       message: "Login successful",

//       token,

//       user: {
//         id: user.id,
//         name: user.name,
//         username: user.username,
//         role: user.role
//       }

//     });


//   } catch (error) {

//     console.error("LOGIN ERROR:", error);

//     res.status(500).json({
//       message: "Login failed"
//     });

//   }

// });


// // ==========================================
// // CREATE USER
// // ==========================================

// router.post("/register", async (req, res) => {

//   try {

//     const {
//       name,
//       username,
//       password,
//       role = "user"
//     } = req.body;


//     if (!name || !username || !password) {

//       return res.status(400).json({
//         message: "All fields are required"
//       });

//     }


//     // Check existing username
//     const [existing] = await db.query(
//       "SELECT id FROM users WHERE username = ? LIMIT 1",
//       [username]
//     );


//     if (existing.length > 0) {

//       return res.status(400).json({
//         message: "Username already exists"
//       });

//     }


//     // Hash password
//     const hashedPassword = await bcrypt.hash(
//       password,
//       10
//     );


//     // Save user
//     await db.query(
//       `
//       INSERT INTO users
//       (name, username, password, role)
//       VALUES (?, ?, ?, ?)
//       `,
//       [
//         name,
//         username,
//         hashedPassword,
//         role
//       ]
//     );


//     res.status(201).json({
//       message: "User created successfully"
//     });


//   } catch (error) {

//     console.error("REGISTER ERROR:", error);

//     res.status(500).json({
//       message: "Failed to create user"
//     });

//   }

// });


// // ==========================================
// // EXPORT ROUTER
// // ==========================================

// module.exports = router;




const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

// ===============================
// FIXED LOGIN CREDENTIALS
// ===============================

const ADMIN_USERNAME = "David";
const ADMIN_PASSWORD = "david@123";

const USER_USERNAME = "user";
const USER_PASSWORD = "user@123";

// ===============================
// LOGIN
// ===============================

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Check Admin
  if (
    username === ADMIN_USERNAME &&
    password === ADMIN_PASSWORD
  ) {
    const token = jwt.sign(
      {
        username: ADMIN_USERNAME,
        role: "admin",
      },
      process.env.JWT_SECRET || "attendance_secret",
      {
        expiresIn: "1d",
      }
    );

    return res.json({
      message: "Admin login successful",
      token,
      user: {
        username: ADMIN_USERNAME,
        role: "admin",
      },
    });
  }

  // Check Normal User
  if (
    username === USER_USERNAME &&
    password === USER_PASSWORD
  ) {
    const token = jwt.sign(
      {
        username: USER_USERNAME,
        role: "user",
      },
      process.env.JWT_SECRET || "attendance_secret",
      {
        expiresIn: "1d",
      }
    );

    return res.json({
      message: "User login successful",
      token,
      user: {
        username: USER_USERNAME,
        role: "user",
      },
    });
  }

  // Invalid credentials
  return res.status(401).json({
    message: "Invalid username or password",
  });
});

module.exports = router;

