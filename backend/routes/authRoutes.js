
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");
const {
  authenticateToken,
} = require("../middleware/authMiddleware");

const router = express.Router();

// LOGIN API
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Email, password and role are required.",
      });
    }

    if (!["admin", "employee"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role.",
      });
    }

    const user = db.prepare(`
      SELECT id, full_name, email, password_hash, role, is_active
      FROM users
      WHERE email = ?
    `).get(email.trim().toLowerCase());

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (user.role !== role) {
      return res.status(403).json({
        success: false,
        message: "Selected role does not match your account.",
      });
    }

    if (!user.is_active) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive.",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
});

// VERIFY CURRENT USER
router.get("/me", authenticateToken, (req, res) => {
  const user = db.prepare(`
    SELECT id, full_name, email, role, is_active
    FROM users
    WHERE id = ?
  `).get(req.user.id);

  if (!user || !user.is_active) {
    return res.status(401).json({
      success: false,
      message: "User account not found or inactive.",
    });
  }

  res.json({
    success: true,
    user,
  });
});

module.exports = router;
