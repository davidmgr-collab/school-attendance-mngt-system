const bcrypt = require("bcryptjs");
const db = require("./db");

async function createAdmin() {
  try {

    const name = "David Mugiraneza";
    const username = "david";
    const password = "david123";
    const role = "admin";

    // Hash password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // Check if David already exists
    const [existing] = await db.query(
      "SELECT id FROM users WHERE username = ?",
      [username]
    );

    if (existing.length > 0) {
      console.log("David already exists.");
      process.exit(0);
    }

    // Create admin
    await db.query(
      `
      INSERT INTO users
      (name, username, password, role)
      VALUES (?, ?, ?, ?)
      `,
      [
        name,
        username,
        hashedPassword,
        role
      ]
    );

    console.log("David admin created successfully!");
    console.log("Username: david");
    console.log("Password: david123");

  } catch (error) {

    console.error("CREATE ADMIN ERROR:", error);

  } finally {

    process.exit();

  }
}

createAdmin();