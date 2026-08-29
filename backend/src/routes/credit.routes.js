import express from "express";

import { getCreditsController } from "../controllers/credit.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", authMiddleware, getCreditsController);

export default router;
