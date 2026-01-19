import express from "express";
import {
  getWork,
  createWork
} from "../controllers/work.controller.js";

const router = express.Router();

router.get("/", getWork);
router.post("/", createWork);

export default router;
