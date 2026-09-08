import express from "express";

import {
  getCreditsController,
  getCreditTransactionsController,
} from "../controllers/credit.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createCreditOrderController } from "../controllers/creditOrder.controller.js";

const router = express.Router();

router.get("/", authMiddleware, getCreditsController);
router.get("/transactions", authMiddleware, getCreditTransactionsController);
router.post("/orders", authMiddleware, createCreditOrderController);

export default router;
