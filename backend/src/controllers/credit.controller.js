import {
  getCreditTransactions,
  getUserCredits,
} from "../services/credit.service.js";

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

export const getCreditTransactionsController = async (req, res) => {
  try {
    const result = await getCreditTransactions(
      req.user.userId,
      req.query.page,
      req.query.limit,
    );

    return res.status(200).json({
      success: true,
      message: "Credit transactions fetched successfully",
      data: result.transactions,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error("Get credit transactions error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
