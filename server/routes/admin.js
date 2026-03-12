import express from "express";
import jwt from "jsonwebtoken";
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import User from "../models/User.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

/* ADMIN LOGIN */
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "admin123") {
    const token = jwt.sign(
      { isAdmin: true },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    return res.json({ token });
  }

  res.status(401).json({ msg: "Invalid admin" });
});

// ADMIN DASHBOARD STATS
router.get("/dashboard", adminMiddleware, async (req, res) => {
  try {
    // total revenue
    const revenueData = await Enrollment.aggregate([
      { $match: { status: "paid" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalRevenue = revenueData[0]?.total || 0;

    const totalOrders = await Enrollment.countDocuments({
      status: "paid",
    });

    const totalUsers = await User.countDocuments();
    const totalCourses = await Course.countDocuments();

    res.json({
      totalRevenue,
      totalOrders,
      totalUsers,
      totalCourses,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/* GET USERS (ADMIN ONLY) */
router.get("/users", adminMiddleware, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

export default router;
