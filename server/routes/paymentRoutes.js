import express from "express";
import Razorpay from "razorpay";
import crypto from "crypto";
import Enrollment from "../models/Enrollment.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

/* ===============================
   CREATE ORDER
================================ */
router.post("/create-order", authMiddleware, async (req, res) => {
  try {

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_SECRET
    });

    const { courseId, amount } = req.body;

    // CHECK IF COURSE ALREADY PURCHASED
    const alreadyBought = await Enrollment.findOne({
      userId: req.userId,
      courseId,
      status: "paid"
    });

    if (alreadyBought) {
      return res.status(400).json({ msg: "Course already purchased" });
    }

    // CREATE RAZORPAY ORDER
    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `course_${courseId}`
    });

    // SAVE PENDING ENROLLMENT
    await Enrollment.create({
      userId: req.userId,
      courseId,
      amount,
      status: "pending",
      razorpayOrderId: order.id
    });

    res.json(order);

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Order creation failed" });
  }
});

/* ===============================
   VERIFY PAYMENT
================================ */
router.post("/verify", authMiddleware, async (req, res) => {
  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(sign)
      .digest("hex");

    // VERIFY SIGNATURE
    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ msg: "Payment verification failed" });
    }

    // UPDATE ENROLLMENT STATUS
    await Enrollment.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        status: "paid",
        razorpayPaymentId: razorpay_payment_id
      }
    );

    res.json({ msg: "Payment successful" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error.message });
  }
});

export default router;