import express from "express";

import {
  getCreditsController,
  getCreditTransactionsController,
} from "../controllers/credit.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  createCreditOrderController,
  verifyCreditPaymentController,
} from "../controllers/creditOrder.controller.js";

const router = express.Router();

router.get("/", authMiddleware, getCreditsController);
router.get("/transactions", authMiddleware, getCreditTransactionsController);
router.post("/orders", authMiddleware, createCreditOrderController);
router.post("/orders/verify", authMiddleware, verifyCreditPaymentController);

export default router;
