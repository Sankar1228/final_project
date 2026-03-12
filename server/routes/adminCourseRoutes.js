import express from "express";
import Course from "../models/Course.js";
import multer from "multer";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

/* IMAGE UPLOAD */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

/* CREATE COURSE (ADMIN ONLY) */
router.post(
  "/courses",
  adminMiddleware,
  upload.single("image"),
  async (req, res) => {
    const course = await Course.create({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      content: req.body.content,
      level: req.body.level,
      image: req.file ? req.file.filename : null,
    });

    res.status(201).json(course);
  }
);

/* GET COURSES */
router.get("/courses", adminMiddleware, async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

/* UPDATE COURSE */
router.put(
  "/courses/:id",
  adminMiddleware,
  upload.single("image"),
  async (req, res) => {
    const updated = await Course.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        image: req.file ? req.file.filename : req.body.image,
      },
      { new: true }
    );

    res.json(updated);
  }
);

/* DELETE COURSE */
router.delete("/courses/:id", adminMiddleware, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Course deleted" });
});

export default router;
