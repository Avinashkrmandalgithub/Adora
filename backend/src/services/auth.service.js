import bcrypt from "bcryptjs";
import crypto from "crypto";

import User from "../models/User.model.js";

import {
  sendPasswordResetEmail,
  sendVerificationEmail,
} from "./email.service.js";

import { generateAccessToken } from "../utils/jwt.js";

const hashToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

const normalizeEmail = (email) => {
  return email.trim().toLowerCase();
};

//  REGISTER
export const registerUser = async (email, password) => {
  try {
    const normalizedEmail = normalizeEmail(email);

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      throw new Error("An account with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Raw token -> email link ke liye
    const rawVerificationToken = crypto.randomBytes(32).toString("hex");

    // DB mein sirf hashed token store hoga
    const verificationToken = hashToken(rawVerificationToken);

    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const user = await User.create({
      email: normalizedEmail,
      password: hashedPassword,

      emailVerificationToken: verificationToken,
      emailVerificationExpires: verificationExpires,

      isEmailVerified: false,
    });

    // Email mein raw token jayega
    await sendVerificationEmail(user.email, rawVerificationToken);

    return {
      userId: user._id,
      email: user.email,
    };
  } catch (error) {
    throw new Error(`Registration failed: ${error.message}`);
  }
};

/* =========================
   VERIFY EMAIL
========================= */

export const verifyUserEmail = async (token) => {
  try {
    if (!token) {
      throw new Error("Verification token is required");
    }

    const hashedToken = hashToken(token);

    const user = await User.findOne({
      emailVerificationToken: hashedToken,
      emailVerificationExpires: {
        $gt: new Date(),
      },
    });

    if (!user) {
      throw new Error("Invalid or expired verification link");
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = null;
    user.emailVerificationExpires = null;

    await user.save();

    return {
      userId: user._id,
      email: user.email,
    };
  } catch (error) {
    throw new Error(`Email verification failed: ${error.message}`);
  }
};

/* =========================
   RESEND VERIFICATION
========================= */

export const resendVerificationEmail = async (email) => {
  try {
    const normalizedEmail = normalizeEmail(email);

    const user = await User.findOne({
      email: normalizedEmail,
    });

    // Don't reveal whether account exists
    if (!user) {
      return;
    }

    // Already verified
    if (user.isEmailVerified) {
      return;
    }

    const rawVerificationToken = crypto.randomBytes(32).toString("hex");

    const verificationToken = hashToken(rawVerificationToken);

    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    user.emailVerificationToken = verificationToken;
    user.emailVerificationExpires = verificationExpires;

    await user.save();

    await sendVerificationEmail(user.email, rawVerificationToken);
  } catch (error) {
    throw new Error(`Resend verification failed: ${error.message}`);
  }
};

/* =========================
   LOGIN
========================= */

export const loginUser = async (email, password) => {
  try {
    const normalizedEmail = normalizeEmail(email);

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      throw new Error("Invalid email or password");
    }

    // Email verification required before login
    if (!user.isEmailVerified) {
      throw new Error("Please verify your email before logging in");
    }

    const accessToken = generateAccessToken(user._id);

    return {
      userId: user._id,
      email: user.email,
      accessToken,
    };
  } catch (error) {
    throw new Error(`Login failed: ${error.message}`);
  }
};

/* =========================
   FORGOT PASSWORD
========================= */

export const forgotPassword = async (email) => {
  try {
    const normalizedEmail = normalizeEmail(email);

    const user = await User.findOne({
      email: normalizedEmail,
    });

    // Don't reveal whether email exists
    if (!user) {
      return;
    }

    const rawResetToken = crypto.randomBytes(32).toString("hex");

    const resetToken = hashToken(rawResetToken);

    const resetExpires = new Date(Date.now() + 15 * 60 * 1000);

    user.passwordResetToken = resetToken;
    user.passwordResetExpires = resetExpires;

    await user.save();

    await sendPasswordResetEmail(user.email, rawResetToken);
  } catch (error) {
    throw new Error(`Password reset request failed: ${error.message}`);
  }
};

/* =========================
   RESET PASSWORD
========================= */

export const resetPassword = async (token, newPassword) => {
  try {
    if (!token) {
      throw new Error("Reset token is required");
    }

    if (!newPassword) {
      throw new Error("New password is required");
    }

    const hashedToken = hashToken(token);

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: {
        $gt: new Date(),
      },
    });

    if (!user) {
      throw new Error("Invalid or expired reset link");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.passwordResetToken = null;
    user.passwordResetExpires = null;

    await user.save();

    return {
      userId: user._id,
      email: user.email,
    };
  } catch (error) {
    throw new Error(`Password reset failed: ${error.message}`);
  }
};

/* =========================
   GET CURRENT USER
========================= */

export const getCurrentUser = async (userId) => {
  const user = await User.findById(userId)
    .select("_id email credits isEmailVerified createdAt")
    .lean();

  if (!user) {
    throw new Error("User not found");
  }

  return {
    userId: user._id,
    email: user.email,
    credits: user.credits,
    isEmailVerified: user.isEmailVerified,
    createdAt: user.createdAt,
  };
};
