import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  username: String,
  email: { type: String, unique: true },
  password: String,
  bio: String,
  otp: Number,
  otpExpire: Date,

});

export default mongoose.model("User", userSchema);


