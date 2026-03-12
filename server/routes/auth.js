import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { sendEmail } from "../utils/SendEmail.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/* SIGN UP */
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ msg: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });

  res.json({ msg: "User registered", user });
});

/* SIGN IN */
router.post("/login", async (req, res) => {
  // ... (existing code)
  const token = jwt.sign(
    { 
      id: user._id, 
      isAdmin: user.email === "admin@gmail.com" // Or add an 'role' field to your User model
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token, user });
});


/* FORGOT PASSWORD */
router.post("/forgot", async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ msg: "User not found" });

  const otp = Math.floor(100000 + Math.random() * 900000);

  user.otp = otp;
  user.otpExpire = Date.now() + 5 * 60 * 1000;
  await user.save();

  await sendEmail(email, otp);
  res.json({ msg: "OTP sent to email" });
});

/* RESET PASSWORD */
router.post("/reset", async (req, res) => {
  const { email, otp, password } = req.body;

  const user = await User.findOne({ email, otp });
  if (!user || user.otpExpire < Date.now()) {
    return res.status(400).json({ msg: "Invalid or expired OTP" });
  }

  user.password = await bcrypt.hash(password, 10);
  user.otp = null;
  user.otpExpire = null;
  await user.save();

  res.json({ msg: "Password reset successful" });
});

/* EDIT PROFILE (PROTECTED) */
router.put("/profile", authMiddleware, async (req, res) => {
  const { name, username, email, bio } = req.body;

  const user = await User.findByIdAndUpdate(
    req.userId,
    { name, username, email, bio },
    { new: true }
  );

  res.json({ user });
});

export default router;
