import express from "express";
import crypto from "crypto";
import Enrollment from "../models/Enrollment.js";

const router = express.Router();

// Razorpay webhook requires RAW body
router.post(
  "/razorpay",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    try {
      const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

      const signature = req.headers["x-razorpay-signature"];

      const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(req.body)
        .digest("hex");

      if (signature !== expectedSignature) {
        return res.status(400).json({ msg: "Invalid signature" });
      }

      const event = JSON.parse(req.body.toString());

      // PAYMENT SUCCESS EVENT
      if (event.event === "payment.captured") {
        const payment = event.payload.payment.entity;

        await Enrollment.findOneAndUpdate(
          { razorpayOrderId: payment.order_id },
          {
            status: "paid",
            razorpayPaymentId: payment.id,
          }
        );
      }

      res.json({ status: "ok" });
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  }
);

export default router;
