import { promoteAd } from "../services/promotion.service.js";

export const promoteAdController = async (req, res) => {
  try {
    const { type } = req.body;

    if (!type) {
      return res.status(400).json({
        success: false,
        message: "Promotion type is required",
      });
    }

    const result = await promoteAd(
      req.user.userId,
      req.params.id,
      type.toUpperCase(),
    );

    return res.status(200).json({
      success: true,
      message: "Ad promoted successfully",
      data: result,
    });
  } catch (error) {
    console.error("Promote ad error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
