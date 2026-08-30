import User from "../models/User.model.js";
import CreditTransaction from "../models/CreditTransaction.model.js";

export const getUserCredits = async (userId) => {
  try {
    const user = await User.findById(userId).select("credits").lean();

    if (!user) {
      throw new Error("User not found");
    }

    return user.credits;
  } catch (error) {
    throw new Error(`Failed to fetch credits: ${error.message}`);
  }
};

export const getCreditTransactions = async (userId, page = 1, limit = 20) => {
  try {
    const currentPage = Math.max(Number(page) || 1, 1);

    const perPage = Math.min(Math.max(Number(limit) || 20, 1), 100);

    const skip = (currentPage - 1) * perPage;

    const [transactions, total] = await Promise.all([
      CreditTransaction.find({
        user: userId,
      })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(perPage)
        .lean(),

      CreditTransaction.countDocuments({
        user: userId,
      }),
    ]);

    return {
      transactions,

      pagination: {
        currentPage,
        perPage,
        totalTransactions: total,
        totalPages: Math.ceil(total / perPage),
        hasNextPage: currentPage < Math.ceil(total / perPage),
        hasPreviousPage: currentPage > 1,
      },
    };
  } catch (error) {
    throw new Error(`Failed to fetch credit transactions: ${error.message}`);
  }
};
