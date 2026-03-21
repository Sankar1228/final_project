import express from "express";
import jwt from "jsonwebtoken";
import authMiddleware from "../middleware/authMiddleware.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

/* ADMIN LOGIN */
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email !== "admin@gmail.com" || password !== "admin123") {
    return res.status(400).json({ msg: "Invalid admin credentials" });
  }

  const token = jwt.sign(
    { id: "admin123", role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
});

/* ADMIN DASHBOARD */
router.get("/dashboard", adminAuth, async (req, res) => {
  res.json({
    totalRevenue: 1000,
    totalOrders: 10,
    totalUsers: 5,
    totalCourses: 3
  });
});

export default router;