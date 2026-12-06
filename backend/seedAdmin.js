
require("dotenv").config();

const bcrypt = require("bcryptjs");
const db = require("./config/db");

async function createAdmin() {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin credentials missing in .env file");
    }

    const existingAdmin = db
      .prepare("SELECT id FROM users WHERE email = ?")
      .get(ADMIN_EMAIL);

    if (existingAdmin) {
      console.log("Admin account already exists!");
      return;
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    db.prepare(`
      INSERT INTO users (full_name, email, password_hash, role)
      VALUES (?, ?, ?, 'admin')
    `).run(ADMIN_NAME, ADMIN_EMAIL, hashedPassword);

    console.log("Admin account created successfully!");
    console.log("Email:", ADMIN_EMAIL);
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    db.close();
  }
}

createAdmin();
