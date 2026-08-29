import { getUserCredits } from "../services/credit.service.js";

export const getCreditsController = async (req, res) => {
  try {
    const credits = await getUserCredits(req.user.userId);

    return res.status(200).json({
      success: true,
      message: "Credits fetched successfully",
      data: {
        credits,
      },
    });
  } catch (error) {
    console.error("Get credits error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
