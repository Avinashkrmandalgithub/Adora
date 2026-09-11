import express from "express";

import {
  forgotPasswordController,
  getCurrentUserController,
  login,
  register,
  resetPasswordController,
  verifyEmail,
  resendVerification,
} from "../controllers/auth.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

import {
  registerLimiter,
  loginLimiter,
  forgotPasswordLimiter,
  resendVerificationLimiter,
  resetPasswordLimiter,
} from "../middlewares/rateLimit.middleware.js";

const router = express.Router();

router.post("/register", registerLimiter, register);

router.get("/verify-email", verifyEmail);

router.post("/login", loginLimiter, login);

router.get("/me", authMiddleware, getCurrentUserController);

router.post(
  "/forgot-password",
  forgotPasswordLimiter,
  forgotPasswordController,
);

router.post("/reset-password", resetPasswordLimiter, resetPasswordController);

router.post(
  "/resend-verification",
  resendVerificationLimiter,
  resendVerification,
);

export default router;
