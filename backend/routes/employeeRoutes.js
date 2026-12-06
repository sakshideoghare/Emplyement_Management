
const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../config/db");

const {
  authenticateToken,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

// All employee routes require Admin authentication
router.use(authenticateToken, authorizeRoles("admin"));

// GET ALL EMPLOYEES
router.get("/", (req, res) => {
  try {
    const employees = db.prepare(`
      SELECT
        id,
        full_name AS fullName,
        email,
        phone,
        department,
        designation,
        joining_date AS joiningDate,
        is_active AS active
      FROM users
      WHERE role = 'employee'
      ORDER BY id DESC
    `).all();

    res.json({
      success: true,
      employees: employees.map((employee) => ({
        ...employee,
        active: Boolean(employee.active),
      })),
    });
  } catch (error) {
    console.error("Get employees error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch employees.",
    });
  }
});

// CREATE EMPLOYEE
router.post("/", async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      department,
      designation,
      joiningDate,
      password,
    } = req.body;

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !department?.trim() ||
      !designation?.trim() ||
      !joiningDate ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields and a temporary password are required.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address.",
      });
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Phone number must contain exactly 10 digits.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Temporary password must be at least 8 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = db.prepare(
      "SELECT id FROM users WHERE email = ?"
    ).get(normalizedEmail);

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "This email address is already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const result = db.prepare(`
      INSERT INTO users (
        full_name,
        email,
        password_hash,
        role,
        phone,
        department,
        designation,
        joining_date
      )
      VALUES (?, ?, ?, 'employee', ?, ?, ?, ?)
    `).run(
      fullName.trim(),
      normalizedEmail,
      hashedPassword,
      phone.trim(),
      department.trim(),
      designation.trim(),
      joiningDate
    );

    res.status(201).json({
      success: true,
      message: "Employee created successfully.",
      employee: {
        id: result.lastInsertRowid,
        fullName: fullName.trim(),
        email: normalizedEmail,
        phone: phone.trim(),
        department,
        designation: designation.trim(),
        joiningDate,
        active: true,
      },
    });
  } catch (error) {
    console.error("Create employee error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create employee.",
    });
  }
});

// UPDATE EMPLOYEE
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      fullName,
      email,
      phone,
      department,
      designation,
      joiningDate,
    } = req.body;

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !department?.trim() ||
      !designation?.trim() ||
      !joiningDate
    ) {
      return res.status(400).json({
        success: false,
        message: "All employee fields are required.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address.",
      });
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Phone number must contain exactly 10 digits.",
      });
    }

    const employee = db.prepare(`
      SELECT id FROM users
      WHERE id = ? AND role = 'employee'
    `).get(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found.",
      });
    }

    const duplicate = db.prepare(`
      SELECT id FROM users
      WHERE email = ? AND id != ?
    `).get(email.trim().toLowerCase(), id);

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "This email address is already registered.",
      });
    }

    db.prepare(`
      UPDATE users
      SET
        full_name = ?,
        email = ?,
        phone = ?,
        department = ?,
        designation = ?,
        joining_date = ?
      WHERE id = ? AND role = 'employee'
    `).run(
      fullName.trim(),
      email.trim().toLowerCase(),
      phone.trim(),
      department.trim(),
      designation.trim(),
      joiningDate,
      id
    );

    res.json({
      success: true,
      message: "Employee updated successfully.",
    });
  } catch (error) {
    console.error("Update employee error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update employee.",
    });
  }
});

// ACTIVATE / DEACTIVATE EMPLOYEE
router.patch("/:id/status", (req, res) => {
  try {
    const { id } = req.params;
    const { active } = req.body;

    if (typeof active !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "A valid active status is required.",
      });
    }

    const result = db.prepare(`
      UPDATE users
      SET is_active = ?
      WHERE id = ? AND role = 'employee'
    `).run(active ? 1 : 0, id);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee not found.",
      });
    }

    res.json({
      success: true,
      message: `Employee ${active ? "activated" : "deactivated"} successfully.`,
    });
  } catch (error) {
    console.error("Employee status error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update employee status.",
    });
  }
});

module.exports = router;
