import Ad from "../models/Ad.model.js";

import { deleteImage, uploadImage } from "./cloudinary.service.js";

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const parseArrayQuery = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  try {
    const parsed = JSON.parse(value);

    if (Array.isArray(parsed)) {
      return parsed.filter(Boolean);
    }

    return [parsed];
  } catch {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
};

const hasContactMethod = (contact) => {
  return Boolean(
    contact?.phone ||
    contact?.whatsapp ||
    contact?.telegram ||
    contact?.arattai,
  );
};

export const createAd = async (userId, adData, files = []) => {
  const uploadedImages = [];

  try {
    const {
      title,
      description,
      age,
      category,
      workType,
      location,
      profile,
      services,
      attentionTo,
      placeOfService,
      contact,
    } = adData;

    if (!files.length) {
      throw new Error("At least one image is required");
    }

    if (files.length > 5) {
      throw new Error("Maximum 5 images are allowed");
    }

    if (!hasContactMethod(contact)) {
      throw new Error("At least one contact method is required");
    }

    for (const file of files) {
      const uploadedImage = await uploadImage(file.buffer);

      uploadedImages.push({
        url: uploadedImage.url,
        publicId: uploadedImage.publicId,
      });
    }

    const ad = await Ad.create({
      user: userId,

      title,
      description,
      age,
      category,
      workType,

      location,
      profile,

      services: services || [],
      attentionTo: attentionTo || [],
      placeOfService: placeOfService || [],

      contact,

      images: uploadedImages,
    });

    return ad;
  } catch (error) {
    // Cleanup Cloudinary uploads if DB creation fails
    for (const image of uploadedImages) {
      try {
        await deleteImage(image.publicId);
      } catch (cleanupError) {
        console.error(
          `Failed to cleanup image: ${image.publicId}`,
          cleanupError,
        );
      }
    }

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
  const newlyUploadedImages = [];

  try {
    const ad = await Ad.findById(adId);

    if (!ad) {
      throw new Error("Ad not found");
    }

    if (ad.user.toString() !== userId.toString()) {
      throw new Error("You are not allowed to update this ad");
    }

    const {
      title,
      description,
      age,
      category,
      workType,
      location,
      profile,
      services,
      attentionTo,
      placeOfService,
      contact,
      removeImages,
    } = adData;

    // Basic fields
    if (title !== undefined) {
      ad.title = title;
    }

    if (description !== undefined) {
      ad.description = description;
    }

    if (age !== undefined) {
      ad.age = age;
    }

    if (category !== undefined) {
      ad.category = category;
    }

    if (workType !== undefined) {
      ad.workType = workType;
    }

    // Location
    if (location !== undefined) {
      ad.location = location;
    }

    // Profile
    if (profile !== undefined) {
      ad.profile = profile;
    }

    // Listing attributes
    if (services !== undefined) {
      ad.services = services;
    }

    if (attentionTo !== undefined) {
      ad.attentionTo = attentionTo;
    }

    if (placeOfService !== undefined) {
      ad.placeOfService = placeOfService;
    }

    // Contact
    if (contact !== undefined) {
      ad.contact = {
        ...(ad.contact || {}),
        ...contact,
      };
    }

    // Remove old images
    if (removeImages) {
      let imagesToRemove = [];

      try {
        imagesToRemove =
          typeof removeImages === "string"
            ? JSON.parse(removeImages)
            : removeImages;
      } catch {
        throw new Error("Invalid removeImages data");
      }

      if (!Array.isArray(imagesToRemove)) {
        throw new Error("Invalid removeImages data");
      }

      for (const item of imagesToRemove) {
        const publicId = typeof item === "string" ? item : item?.publicId;

        if (!publicId) {
          continue;
        }

        const existingImage = ad.images.find(
          (image) => image.publicId === publicId,
        );

        if (!existingImage) {
          continue;
        }

        await deleteImage(publicId);

        ad.images = ad.images.filter((image) => image.publicId !== publicId);
      }
    }

    // Add new images
    if (files.length) {
      if (ad.images.length + files.length > 5) {
        throw new Error("Maximum 5 images are allowed");
      }

      for (const file of files) {
        const uploadedImage = await uploadImage(file.buffer);

        const image = {
          url: uploadedImage.url,
          publicId: uploadedImage.publicId,
        };

        newlyUploadedImages.push(image);
        ad.images.push(image);
      }
    }

    // Always keep at least one image
    if (!ad.images.length) {
      throw new Error("Ad must have at least one image");
    }

    await ad.save();

    return ad;
  } catch (error) {
    // Cleanup only images uploaded during this update
    for (const image of newlyUploadedImages) {
      try {
        await deleteImage(image.publicId);
      } catch (cleanupError) {
        console.error(
          `Failed to cleanup image: ${image.publicId}`,
          cleanupError,
        );
      }
    }

    throw new Error(`Failed to update ad: ${error.message}`);
  }
};

export const deleteAd = async (userId, adId) => {
  try {
    const ad = await Ad.findById(adId);

    if (!ad) {
      throw new Error("Ad not found");
    }

    if (ad.user.toString() !== userId.toString()) {
      throw new Error("You are not allowed to delete this ad");
    }

    // Delete all Cloudinary images
    for (const image of ad.images || []) {
      if (!image.publicId) {
        continue;
      }

      try {
        await deleteImage(image.publicId);
      } catch (error) {
        console.error(
          `Failed to delete Cloudinary image: ${image.publicId}`,
          error,
        );
      }
    }

    // Delete MongoDB document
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
      area,

      ethnicity,
      nationality,
      breast,
      hair,
      bodyType,
      appearance,
      profileType,

      services,
      attentionTo,
      placeOfService,

      page = 1,
      limit = 20,
      sort = "newest",
    } = query;

    const currentPage = Math.max(Number(page) || 1, 1);

    const perPage = Math.min(Math.max(Number(limit) || 20, 1), 50);

    const skip = (currentPage - 1) * perPage;

    const matchStage = {
      status: "active",
    };

    // Search
    if (typeof search === "string" && search.trim()) {
      const searchText = escapeRegex(search.trim());

      const searchRegex = {
        $regex: searchText,
        $options: "i",
      };

      matchStage.$or = [{ title: searchRegex }, { description: searchRegex }];
    }

    // Category
    if (typeof category === "string" && category.trim()) {
      const categoryRegex = escapeRegex(category.trim());

      matchStage.category = {
        $regex: `^${categoryRegex}$`,
        $options: "i",
      };
    }

    // Location
    if (typeof country === "string" && country.trim()) {
      const countryRegex = escapeRegex(country.trim());

      matchStage["location.country"] = {
        $regex: `^${countryRegex}$`,
        $options: "i",
      };
    }

    if (typeof state === "string" && state.trim()) {
      const stateRegex = escapeRegex(state.trim());

      matchStage["location.state"] = {
        $regex: `^${stateRegex}$`,
        $options: "i",
      };
    }

    if (typeof city === "string" && city.trim()) {
      const cityRegex = escapeRegex(city.trim());

      matchStage["location.city"] = {
        $regex: `^${cityRegex}$`,
        $options: "i",
      };
    }

    // Area
    if (typeof area === "string" && area.trim()) {
      const areaRegex = escapeRegex(area.trim());

      matchStage["location.area"] = {
        $regex: areaRegex,
        $options: "i",
      };
    }

    // Profile filters
    if (typeof ethnicity === "string" && ethnicity.trim()) {
      matchStage["profile.ethnicity"] = ethnicity.trim();
    }

    if (typeof nationality === "string" && nationality.trim()) {
      matchStage["profile.nationality"] = nationality.trim();
    }

    if (typeof breast === "string" && breast.trim()) {
      matchStage["profile.breast"] = breast.trim();
    }

    if (typeof hair === "string" && hair.trim()) {
      matchStage["profile.hair"] = hair.trim();
    }

    if (typeof bodyType === "string" && bodyType.trim()) {
      matchStage["profile.bodyType"] = bodyType.trim();
    }

    if (typeof appearance === "string" && appearance.trim()) {
      matchStage["profile.appearance"] = appearance.trim();
    }

    if (typeof profileType === "string" && profileType.trim()) {
      matchStage["profile.profileType"] = profileType.trim();
    }

    // Array filters
    const serviceList = parseArrayQuery(services);

    if (serviceList.length) {
      matchStage.services = {
        $all: serviceList,
      };
    }

    const attentionList = parseArrayQuery(attentionTo);

    if (attentionList.length) {
      matchStage.attentionTo = {
        $all: attentionList,
      };
    }

    const placeList = parseArrayQuery(placeOfService);

    if (placeList.length) {
      matchStage.placeOfService = {
        $all: placeList,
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

      // Calculate active promotion rank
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

      // Promoted listings first
      {
        $sort: {
          promotionRank: -1,
          ...secondarySort,
          _id: -1,
        },
      },

      // Pagination + total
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
