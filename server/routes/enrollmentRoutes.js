import express from "express";
import Enrollment from "../models/Enrollment.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/check/:courseId", authMiddleware, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      userId: req.userId,
      courseId: req.params.courseId,
      status: "paid"
    });
    res.json({ purchased: !!enrollment });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;
