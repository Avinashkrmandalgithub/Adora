import { searchLocations } from "../services/location.service.js";

export const searchLocationsController = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Search query must contain at least 2 characters",
      });
    }

    const locations = await searchLocations(q);

    return res.status(200).json({
      success: true,
      data: locations,
    });
  } catch (error) {
    console.error("Location search error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to search locations",
    });
  }
};
