import User from "../models/User.model.js";

export const getUserCredits = async (userId) => {
  try {
    const user = await User.findById(userId)
      .select("credits")
      .lean();

    if (!user) {
      throw new Error("User not found");
    }

    return user.credits;
  } catch (error) {
    throw new Error(
      `Failed to fetch credits: ${error.message}`
    );
  }
};
