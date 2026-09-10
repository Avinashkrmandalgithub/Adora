import User from "../models/User.model.js";
import {
  forgotPassword,
  getCurrentUser,
  loginUser,
  registerUser,
  resetPassword,
  verifyUserEmail,
} from "../services/auth.service.js";
import { verifyTurnstileToken } from "../services/turnstile.service.js";

export const register = async (req, res) => {
  try {
    const { email, password, turnstileToken } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // const isHuman = await verifyTurnstileToken(turnstileToken, req.ip);
    const isHuman =
      process.env.NODE_ENV === "development"
        ? true
        : await verifyTurnstileToken(turnstileToken, req.ip);

    if (!isHuman) {
      return res.status(403).json({
        success: false,
        message: "Security verification failed. Please try again.",
      });
    }

    const result = await registerUser(email, password);

    return res.status(201).json({
      success: true,
      message: "Account created successfully. Please verify your email.",
      data: {
        userId: result.userId,
        email: result.email,
      },
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    const result = await verifyUserEmail(token);

    return res.status(200).json({
      success: true,
      message: "Email verified successfully. Your account is now active.",
      data: {
        userId: result.userId,
        email: result.email,
      },
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, turnstileToken } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // const isHuman = await verifyTurnstileToken(turnstileToken, req.ip);
    const isHuman =
      process.env.NODE_ENV === "development"
        ? true
        : await verifyTurnstileToken(turnstileToken, req.ip);

    if (!isHuman) {
      return res.status(403).json({
        success: false,
        message: "Security verification failed. Please try again.",
      });
    }

    const result = await loginUser(email, password);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        userId: result.userId,
        email: result.email,
        accessToken: result.accessToken,
      },
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

export const forgotPasswordController = async (req, res) => {
  try {
    const { email, turnstileToken } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // const isHuman = await verifyTurnstileToken(turnstileToken, req.ip);
    const isHuman =
      process.env.NODE_ENV === "development"
        ? true
        : await verifyTurnstileToken(turnstileToken, req.ip);

    if (!isHuman) {
      return res.status(403).json({
        success: false,
        message: "Security verification failed. Please try again.",
      });
    }

    await forgotPassword(email);

    return res.status(200).json({
      success: true,
      message:
        "If an account exists with this email, a password reset link has been sent.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const resetPasswordController = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Token and new password are required",
      });
    }

    const result = await resetPassword(token, newPassword);

    return res.status(200).json({
      success: true,
      message: "Password reset successfully.",
      data: {
        userId: result.userId,
        email: result.email,
      },
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCurrentUserController = async (req, res) => {
  try {
    const user = await getCurrentUser(req.user.userId);

    return res.status(200).json({
      success: true,
      message: "Current user fetched successfully",
      data: user,
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
