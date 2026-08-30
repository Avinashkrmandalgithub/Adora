import Ad from "../models/Ad.model.js";
import User from "../models/User.model.js";

import {
  PROMOTION_COSTS,
  PROMOTION_DURATION_DAYS,
} from "../config/promotion.config.js";

const PROMOTION_MAP = {
  BOOST: {
    cost: PROMOTION_COSTS.BOOST,
    activeField: "isBoosted",
    expiryField: "boostExpiresAt",
    rank: 1,
  },

  TOP: {
    cost: PROMOTION_COSTS.TOP,
    activeField: "isTop",
    expiryField: "topExpiresAt",
    rank: 2,
  },

  SUPER_TOP: {
    cost: PROMOTION_COSTS.SUPER_TOP,
    activeField: "isSuperTop",
    expiryField: "superTopExpiresAt",
    rank: 3,
  },
};

export const promoteAd = async (userId, adId, type) => {
  try {
    const promotion = PROMOTION_MAP[type];

    if (!promotion) {
      throw new Error("Invalid promotion type. Use BOOST, TOP or SUPER_TOP");
    }

    const ad = await Ad.findById(adId);

    if (!ad) {
      throw new Error("Ad not found");
    }

    // Ownership
    if (ad.user.toString() !== userId.toString()) {
      throw new Error("You are not allowed to promote this ad");
    }

    if (ad.status !== "active") {
      throw new Error("Only active ads can be promoted");
    }

    const now = new Date();

    // Check currently active promotion
    const currentRank = getCurrentPromotionRank(ad, now);

    // Same or lower promotion cannot be purchased
    if (currentRank >= promotion.rank) {
      throw new Error(
        "This ad already has an equal or higher active promotion",
      );
    }

    // Atomic credit deduction
    const user = await User.findOneAndUpdate(
      {
        _id: userId,
        credits: {
          $gte: promotion.cost,
        },
      },
      {
        $inc: {
          credits: -promotion.cost,
        },
      },
      {
        new: true,
      },
    );

    if (!user) {
      throw new Error("Insufficient credits");
    }

    const durationDays = PROMOTION_DURATION_DAYS[type];

    const expiresAt = new Date(
      now.getTime() + durationDays * 24 * 60 * 60 * 1000,
    );

    ad.promotion[promotion.activeField] = true;

    ad.promotion[promotion.expiryField] = expiresAt;

    ad.promotion.creditsUsed += promotion.cost;

    await ad.save();

    return {
      ad,
      remainingCredits: user.credits,
      promotion: {
        type,
        cost: promotion.cost,
        durationDays,
        expiresAt,
      },
    };
  } catch (error) {
    throw new Error(`Failed to promote ad: ${error.message}`);
  }
};

const getCurrentPromotionRank = (ad, now) => {
  if (
    ad.promotion?.isSuperTop &&
    ad.promotion?.superTopExpiresAt &&
    ad.promotion.superTopExpiresAt > now
  ) {
    return 3;
  }

  if (
    ad.promotion?.isTop &&
    ad.promotion?.topExpiresAt &&
    ad.promotion.topExpiresAt > now
  ) {
    return 2;
  }

  if (
    ad.promotion?.isBoosted &&
    ad.promotion?.boostExpiresAt &&
    ad.promotion.boostExpiresAt > now
  ) {
    return 1;
  }

  return 0;
};
