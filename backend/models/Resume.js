import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  personalInfo: Object,
  education: Array,
  skills: Array,
  experience: Array,
  template: String,
  aiScore: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Resume", resumeSchema);
