import mongoose from "mongoose";

const templateSchema = new mongoose.Schema({
  name: String,
  layout: String,
  isActive: { type: Boolean, default: true }
});

export default mongoose.model("Template", templateSchema);
