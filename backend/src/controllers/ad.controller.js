import {
  createAd,
  getAdById,
  getAllAds,
  getMyAds,
} from "../services/ad.service.js";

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

export const getAllAdsController = async (req, res) => {
  try {
    const ads = await getAllAds();

    return res.status(200).json({
      success: true,
      message: "Ads fetched successfully",
      data: ads,
    });
  } catch (error) {
    console.error("Get all ads error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAdByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const ad = await getAdById(id);

    return res.status(200).json({
      success: true,
      message: "Ad fetched successfully",
      data: ad,
    });
  } catch (error) {
    console.error("Get ad error:", error);

    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMyAdsController = async (req, res) => {
  try {
    const ads = await getMyAds(req.user.userId);

    return res.status(200).json({
      success: true,
      message: "Your ads fetched successfully",
      data: ads,
    });
  } catch (error) {
    console.error("Get my ads error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
