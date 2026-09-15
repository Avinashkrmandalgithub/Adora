import {
  createAd,
  deleteAd,
  getAdById,
  getAllAds,
  getMyAds,
  updateAd,
} from "../services/ad.service.js";

const parseJson = (value, fallback = undefined) => {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch {
    throw new Error("Invalid JSON data received");
  }
};

export const createAdController = async (req, res) => {
  try {
    const {
      title,
      description,
      age,
      category,
      location,
      services,
      attentionTo,
      placeOfService,
      contact,
    } = req.body;

    // Required fields
    if (!title || !description || !age || !category) {
      return res.status(400).json({
        success: false,
        message:
          "Title, description, age and category are required",
      });
    }

    const parsedLocation = parseJson(location);
    const parsedContact = parseJson(contact);

    if (!parsedLocation) {
      return res.status(400).json({
        success: false,
        message: "Valid location is required",
      });
    }

    if (!parsedContact) {
      return res.status(400).json({
        success: false,
        message: "At least one contact method is required",
      });
    }

    const ad = await createAd(
      req.user.userId,
      {
        title: title.trim(),
        description: description.trim(),
        age: Number(age),
        category: category.trim(),

        location: parsedLocation,

        services: parseJson(services, []),
        attentionTo: parseJson(attentionTo, []),
        placeOfService: parseJson(placeOfService, []),

        contact: parsedContact,
      },
      req.files || [],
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
    const result = await getAllAds(req.query);

    return res.status(200).json({
      success: true,
      message: "Ads fetched successfully",
      data: result.ads,
      pagination: result.pagination,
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

export const updateAdController = async (req, res) => {
  try {
    const {
      title,
      description,
      age,
      category,
      location,
      services,
      attentionTo,
      placeOfService,
      contact,
      removeImages,
    } = req.body;

    const ad = await updateAd(
      req.user.userId,
      req.params.id,
      {
        title,
        description,
        age: age !== undefined ? Number(age) : undefined,
        category,

        location: parseJson(location),

        services: parseJson(services),
        attentionTo: parseJson(attentionTo),
        placeOfService: parseJson(placeOfService),

        contact: parseJson(contact),

        removeImages,
      },
      req.files || [],
    );

    return res.status(200).json({
      success: true,
      message: "Ad updated successfully",
      data: ad,
    });
  } catch (error) {
    console.error("Update ad error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteAdController = async (req, res) => {
  try {
    const result = await deleteAd(
      req.user.userId,
      req.params.id,
    );

    return res.status(200).json({
      success: true,
      message: "Ad deleted successfully",
      data: result,
    });
  } catch (error) {
    console.error("Delete ad error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
