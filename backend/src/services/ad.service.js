import Ad from "../models/Ad.model.js";
import { deleteImage, uploadImage } from "./cloudinary.service.js";

export const createAd = async (userId, adData, files = []) => {
  try {
    const { title, description, category, location, contact } = adData;

    const images = [];

    for (const file of files) {
      const uploadedImage = await uploadImage(file.buffer);

      images.push({
        url: uploadedImage.url,
        publicId: uploadedImage.publicId,
      });
    }

    const ad = await Ad.create({
      user: userId,
      title,
      description,
      category,
      location,
      contact,
      images,
    });

    return ad;
  } catch (error) {
    throw new Error(`Failed to create ad: ${error.message}`);
  }
};

export const getMyAds = async (userId) => {
  try {
    const ads = await Ad.find({
      user: userId,
    })
      .sort({ createdAt: -1 })
      .lean();

    return ads;
  } catch (error) {
    throw new Error(`Failed to fetch your ads: ${error.message}`);
  }
};

export const updateAd = async (userId, adId, adData, files = []) => {
  try {
    const ad = await Ad.findById(adId);

    if (!ad) {
      throw new Error("Ad not found");
    }

    // Ownership check
    if (ad.user.toString() !== userId.toString()) {
      throw new Error("You are not allowed to update this ad");
    }

    const { title, description, category, location, contact, removeImages } =
      adData;

    // Update basic fields only if provided
    if (title !== undefined) {
      ad.title = title;
    }

    if (description !== undefined) {
      ad.description = description;
    }

    if (category !== undefined) {
      ad.category = category;
    }

    if (location !== undefined) {
      ad.location = location;
    }

    if (contact !== undefined) {
      ad.contact = contact;
    }

    // Remove selected old images
    if (removeImages) {
      const publicIds = JSON.parse(removeImages);

      for (const publicId of publicIds) {
        const existingImage = ad.images.find(
          (image) => image.publicId === publicId,
        );

        if (existingImage) {
          await deleteImage(publicId);

          ad.images = ad.images.filter((image) => image.publicId !== publicId);
        }
      }
    }

    // Add new images
    for (const file of files) {
      const uploadedImage = await uploadImage(file.buffer);

      ad.images.push({
        url: uploadedImage.url,
        publicId: uploadedImage.publicId,
      });
    }

    await ad.save();

    return ad;
  } catch (error) {
    throw new Error(`Failed to update ad: ${error.message}`);
  }
};

export const deleteAd = async (userId, adId) => {
  try {
    const ad = await Ad.findById(adId);

    if (!ad) {
      throw new Error("Ad not found");
    }

    // Ownership check
    if (ad.user.toString() !== userId.toString()) {
      throw new Error("You are not allowed to delete this ad");
    }

    // Delete all images from Cloudinary
    for (const image of ad.images) {
      try {
        await deleteImage(image.publicId);
      } catch (error) {
        console.error(
          `Failed to delete Cloudinary image: ${image.publicId}`,
          error,
        );
      }
    }

    // Delete ad from MongoDB
    await Ad.findByIdAndDelete(adId);

    return {
      adId: ad._id,
    };
  } catch (error) {
    throw new Error(`Failed to delete ad: ${error.message}`);
  }
};

export const getAllAds = async (query) => {
  try {
    const {
      search,
      category,
      country,
      state,
      city,
      page = 1,
      limit = 20,
      sort = "newest",
    } = query;

    const currentPage = Math.max(Number(page) || 1, 1);

    const perPage = Math.min(Math.max(Number(limit) || 20, 1), 100);

    const skip = (currentPage - 1) * perPage;

    const matchStage = {
      status: "active",
    };

    // Search
    if (search?.trim()) {
      const searchRegex = {
        $regex: search.trim(),
        $options: "i",
      };

      matchStage.$or = [{ title: searchRegex }, { description: searchRegex }];
    }

    // Category
    if (category?.trim()) {
      matchStage.category = {
        $regex: `^${category.trim()}$`,
        $options: "i",
      };
    }

    // Location
    if (country?.trim()) {
      matchStage["location.country"] = {
        $regex: `^${country.trim()}$`,
        $options: "i",
      };
    }

    if (state?.trim()) {
      matchStage["location.state"] = {
        $regex: `^${state.trim()}$`,
        $options: "i",
      };
    }

    if (city?.trim()) {
      matchStage["location.city"] = {
        $regex: `^${city.trim()}$`,
        $options: "i",
      };
    }

    // Sorting
    let secondarySort = {
      createdAt: -1,
    };

    if (sort === "oldest") {
      secondarySort = {
        createdAt: 1,
      };
    }

    if (sort === "updated") {
      secondarySort = {
        updatedAt: -1,
      };
    }

    const now = new Date();

    const pipeline = [
      {
        $match: matchStage,
      },

      // Calculate current promotion rank
      {
        $addFields: {
          promotionRank: {
            $switch: {
              branches: [
                {
                  // SUPER TOP
                  case: {
                    $and: [
                      {
                        $eq: ["$promotion.isSuperTop", true],
                      },
                      {
                        $ne: ["$promotion.superTopExpiresAt", null],
                      },
                      {
                        $gt: ["$promotion.superTopExpiresAt", now],
                      },
                    ],
                  },
                  then: 3,
                },

                {
                  // TOP
                  case: {
                    $and: [
                      {
                        $eq: ["$promotion.isTop", true],
                      },
                      {
                        $ne: ["$promotion.topExpiresAt", null],
                      },
                      {
                        $gt: ["$promotion.topExpiresAt", now],
                      },
                    ],
                  },
                  then: 2,
                },

                {
                  // BOOST
                  case: {
                    $and: [
                      {
                        $eq: ["$promotion.isBoosted", true],
                      },
                      {
                        $ne: ["$promotion.boostExpiresAt", null],
                      },
                      {
                        $gt: ["$promotion.boostExpiresAt", now],
                      },
                    ],
                  },
                  then: 1,
                },
              ],

              default: 0,
            },
          },
        },
      },

      // Highest promotion first
      {
        $sort: {
          promotionRank: -1,
          ...secondarySort,
          _id: -1,
        },
      },

      // Pagination
      {
        $facet: {
          data: [
            {
              $skip: skip,
            },
            {
              $limit: perPage,
            },
            {
              $project: {
                promotionRank: 0,
              },
            },
          ],

          total: [
            {
              $count: "count",
            },
          ],
        },
      },
    ];

    const result = await Ad.aggregate(pipeline);

    const ads = result[0]?.data || [];

    const totalAds = result[0]?.total[0]?.count || 0;

    const totalPages = Math.ceil(totalAds / perPage);

    return {
      ads,

      pagination: {
        currentPage,
        perPage,
        totalAds,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1,
      },
    };
  } catch (error) {
    throw new Error(`Failed to fetch ads: ${error.message}`);
  }
};

export const getAdById = async (adId) => {
  try {
    const ad = await Ad.findOne({
      _id: adId,
      status: "active",
    }).lean();

    if (!ad) {
      throw new Error("Ad not found");
    }

    return ad;
  } catch (error) {
    throw new Error(`Failed to fetch ad: ${error.message}`);
  }
};
