import User from "../models/User.js";
import Resume from "../models/Resume.js";

export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-passwordHash");
  res.json(users);
};

export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  await Resume.deleteMany({ userId: req.params.id });
  res.json({ msg: "User and resumes deleted" });
};
