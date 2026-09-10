import express from "express";
import {
  forgotPasswordController,
  getCurrentUserController,
  login,
  register,
  resetPasswordController,
  verifyEmail,
} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.get("/verify-email", verifyEmail);
router.post("/login", login);
router.get("/me", authMiddleware, getCurrentUserController);

router.post("/forgot-password", forgotPasswordController);
router.post("/reset-password", resetPasswordController);

export default router;
