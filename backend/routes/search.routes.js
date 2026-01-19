import express from "express";
import { searchProjects } from "../controllers/search.controller.js";

const router = express.Router();

router.get("/", searchProjects);

export default router;
