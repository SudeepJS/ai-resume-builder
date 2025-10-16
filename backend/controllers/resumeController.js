import Resume from "../models/Resume.js";
import { analyzeResume } from "./aiController.js";

export const createResume = async (req, res) => {
  try {
    const resume = new Resume(req.body);
    const score = await analyzeResume(resume);
    resume.aiScore = score;
    await resume.save();
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getResumes = async (req, res) => {
  const list = await Resume.find({ userId: req.params.userId });
  res.json(list);
};
