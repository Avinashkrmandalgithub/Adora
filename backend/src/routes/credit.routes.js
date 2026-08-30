import express from "express";

import {
  getCreditsController,
  getCreditTransactionsController,
} from "../controllers/credit.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", authMiddleware, getCreditsController);
router.get("/transactions", authMiddleware, getCreditTransactionsController);

export default router;
