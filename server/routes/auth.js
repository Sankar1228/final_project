import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { sendEmail } from "../utils/SendEmail.js";

const router = express.Router();

/* SIGNUP */
router.post("/signup", async (req, res) => {

  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });

  if (exists) {
    return res.status(400).json({ msg: "User already exists" });
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashed
  });

  res.json({ msg: "User registered", user });

});

/* LOGIN */
router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, user });

  } catch (error) {

    console.error(error);

    res.status(500).json({ msg: "Server error" });

  }

});

/* FORGOT PASSWORD */
router.post("/forgot", async (req, res) => {

  try {

    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.otp = otp;
    user.otpExpire = Date.now() + 5 * 60 * 1000;

    await user.save();

    await sendEmail(email, otp);

    res.json({ msg: "OTP sent to email" });

  } catch (error) {

    console.error(error);

    res.status(500).json({ msg: "Email sending failed" });

  }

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

export default router;