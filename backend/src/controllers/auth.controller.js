import {
  forgotPassword,
  getCurrentUser,
  loginUser,
  registerUser,
  resendVerificationEmail,
  resetPassword,
  verifyUserEmail,
} from "../services/auth.service.js";

import { verifyTurnstileToken } from "../services/turnstile.service.js";

/* =========================
   REGISTER
========================= */

export const register = async (req, res) => {
  try {
    const { email, password, turnstileToken } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const isHuman =
      process.env.NODE_ENV === "development"
        ? true
        : await verifyTurnstileToken(turnstileToken, req.ip);

    if (!isHuman) {
      return res.status(400).json({
        success: false,
        message: "Bot verification failed",
      });
    }

    const result = await registerUser(email, password);

    return res.status(201).json({
      success: true,
      message:
        "Registration successful. Please check your email to verify your account.",
      data: result,
    });
  } catch (error) {
    console.error("Register error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   VERIFY EMAIL
========================= */

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Verification token is required",
      });
    }

    const result = await verifyUserEmail(token);

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
      data: result,
    });
  } catch (error) {
    console.error("Email verification error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   LOGIN
========================= */

export const login = async (req, res) => {
  try {
    const { email, password, turnstileToken } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const isHuman =
      process.env.NODE_ENV === "development"
        ? true
        : await verifyTurnstileToken(turnstileToken, req.ip);

    if (!isHuman) {
      return res.status(400).json({
        success: false,
        message: "Bot verification failed",
      });
    }

    const result = await loginUser(email, password);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   RESEND VERIFICATION
========================= */

export const resendVerification = async (req, res) => {
  try {
    const { email, turnstileToken } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const isHuman =
      process.env.NODE_ENV === "development"
        ? true
        : await verifyTurnstileToken(turnstileToken, req.ip);

    if (!isHuman) {
      return res.status(400).json({
        success: false,
        message: "Bot verification failed",
      });
    }

    await resendVerificationEmail(email);

    // Generic response
    // Don't reveal whether account exists
    return res.status(200).json({
      success: true,
      message:
        "If the account exists and is not verified, a verification email has been sent.",
    });
  } catch (error) {
    console.error("Resend verification error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   FORGOT PASSWORD
========================= */

export const forgotPasswordController = async (req, res) => {
  try {
    const { email, turnstileToken } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const isHuman =
      process.env.NODE_ENV === "development"
        ? true
        : await verifyTurnstileToken(turnstileToken, req.ip);

    if (!isHuman) {
      return res.status(400).json({
        success: false,
        message: "Bot verification failed",
      });
    }

    await forgotPassword(email);

    return res.status(200).json({
      success: true,
      message:
        "If an account exists with this email, a password reset link has been sent.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   RESET PASSWORD
========================= */

export const resetPasswordController = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Reset token and new password are required",
      });
    }

    const result = await resetPassword(token, newPassword);

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
      data: result,
    });
  } catch (error) {
    console.error("Reset password error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   GET CURRENT USER
========================= */

export const getCurrentUserController = async (req, res) => {
  try {
    const result = await getCurrentUser(req.user.userId);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
