import { createAd } from "../services/ad.service.js";

export const createAdController = async (req, res) => {
  try {
    const { title, description, category, location, contact } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, description and category are required",
      });
    }

    const ad = await createAd(
      req.user.userId,
      {
        title,
        description,
        category,
        location,
        contact: contact ? JSON.parse(contact) : undefined,
      },
      req.files,
    );

    return res.status(201).json({
      success: true,
      message: "Ad created successfully",
      data: ad,
    });
  } catch (error) {
    console.error("Create ad error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
