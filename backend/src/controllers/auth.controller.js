import { registerUser } from "../services/auth.service.js";

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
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
