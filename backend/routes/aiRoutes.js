import express from "express";
import { analyzeResume, suggestSkills } from "../controllers/aiController.js";

const router = express.Router();

router.post("/analyze", analyzeResume);
router.post("/suggest-skills", suggestSkills);

export default router;
