import express from "express";
import { createResume, getResumes } from "../controllers/resumeController.js";
const router = express.Router();

router.post("/", createResume);
router.get("/:userId", getResumes);

export default router;
