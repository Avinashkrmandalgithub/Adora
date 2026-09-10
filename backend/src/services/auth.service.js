import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/User.model.js";
import {
  sendPasswordResetEmail,
  sendVerificationEmail,
} from "./email.service.js";
import { generateAccessToken } from "../utils/jwt.js";

export const registerUser = async (email, password) => {
  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error("An account with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const verificationToken = crypto.randomBytes(32).toString("hex");

    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const user = await User.create({
      email,
      password: hashedPassword,
      emailVerificationToken: verificationToken,
      emailVerificationExpires: verificationExpires,
    });

    await sendVerificationEmail(user.email, verificationToken);

    return {
      userId: user._id,
      email: user.email,
    };
  } catch (error) {
    throw new Error(`Registration failed: ${error.message}`);
  }
};

export const verifyUserEmail = async (token) => {
  try {
    if (!token) {
      throw new Error("Verification token is required");
    }

    const user = await User.findOne({
      emailVerificationToken: token,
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

export const loginUser = async (email, password) => {
  try {
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      throw new Error("Invalid email or password");
    }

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

export const forgotPassword = async (email) => {
  try {
    const user = await User.findOne({ email });

    // not to  reveal whether email exists
    if (!user) {
      return;
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetExpires = new Date(Date.now() + 15 * 60 * 1000);

    user.passwordResetToken = resetToken;
    user.passwordResetExpires = resetExpires;

    await user.save();

    await sendPasswordResetEmail(user.email, resetToken);
  } catch (error) {
    throw new Error(`Password reset request failed: ${error.message}`);
  }
};

export const resetPassword = async (token, newPassword) => {
  try {
    if (!token) {
      throw new Error("Reset token is required");
    }

    if (!newPassword) {
      throw new Error("New password is required");
    }

    const user = await User.findOne({
      passwordResetToken: token,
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
