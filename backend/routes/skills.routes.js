import express from "express";
import { getTopSkills } from "../controllers/skills.controller.js";

const router = express.Router();

router.get("/top", getTopSkills);

export default router;
