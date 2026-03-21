import express from "express";
import Course from "../models/Course.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

/* GET COURSES */
router.get("/", adminAuth, async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

/* ADD COURSE */
router.post("/", adminAuth, async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
});

/* UPDATE */
router.put("/:id", adminAuth, async (req, res) => {
  const updated = await Course.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

/* DELETE */
router.delete("/:id", adminAuth, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

export default router;