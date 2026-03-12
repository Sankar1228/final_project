import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    content: { type: String, required: true },
    level: { type: String, required: true },
    image: { type: String }, // image path
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);