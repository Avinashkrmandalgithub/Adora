import { createReport } from "../services/report.service.js";

export const createReportController = async (req, res) => {
  try {
    const { adId, reason, description } = req.body;

    if (!adId || !reason) {
      return res.status(400).json({
        success: false,
        message: "Ad ID and report reason are required",
      });
    }

    const report = await createReport(
      req.user.userId,
      adId,
      reason,
      description || "",
    );

    return res.status(201).json({
      success: true,
      message: "Report submitted successfully",
      data: report,
    });
  } catch (error) {
    console.error("Create report error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already reported this ad",
      });
    }

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
