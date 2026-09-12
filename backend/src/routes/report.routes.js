import express from "express";

import { createReportController } from "../controllers/report.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, createReportController);

export default router;
