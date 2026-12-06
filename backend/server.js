
require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Database connection
const db = require("./config/db");

// Authentication routes
const authRoutes = require("./routes/authRoutes");

const employeeRoutes = require("./routes/employeeRoutes");


const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "WorkFlow Backend is Running!",
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal server error.",
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`WorkFlow Backend running at http://localhost:${PORT}`);
});
