import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/User.model.js";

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

    return {
      userId: user._id,
      email: user.email,
      verificationToken,
    };
  } catch (error) {
    throw new Error(`Registration failed: ${error.message}`);
  }
};
