import mongoose from "mongoose";

import Report from "../models/Report.model.js";
import Ad from "../models/Ad.model.js";

export const createReport = async (userId, adId, reason, description = "") => {
  try {
    if (!mongoose.Types.ObjectId.isValid(adId)) {
      throw new Error("Invalid ad ID");
    }

    const ad = await Ad.findById(adId);

    if (!ad) {
      throw new Error("Ad not found");
    }

    if (ad.status !== "active") {
      throw new Error("This ad is no longer active");
    }

    const existingReport = await Report.findOne({
      ad: adId,
      reporter: userId,
    });

    if (existingReport) {
      throw new Error("You have already reported this ad");
    }

    const report = await Report.create({
      ad: adId,
      reporter: userId,
      reason,
      description: description.trim(),
    });

    return report;
  } catch (error) {
    throw new Error(error.message);
  }
};
