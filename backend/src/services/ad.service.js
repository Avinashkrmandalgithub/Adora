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

    const filter = {
      status: "active",
    };

    // Search
    if (search) {
      filter.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Category
    if (category) {
      filter.category = {
        $regex: `^${category}$`,
        $options: "i",
      };
    }

    // Location filters
    if (country) {
      filter["location.country"] = {
        $regex: `^${country}$`,
        $options: "i",
      };
    }

    if (state) {
      filter["location.state"] = {
        $regex: `^${state}$`,
        $options: "i",
      };
    }

    if (city) {
      filter["location.city"] = {
        $regex: `^${city}$`,
        $options: "i",
      };
    }

    // Pagination
    const currentPage = Math.max(Number(page) || 1, 1);

    const perPage = Math.min(Math.max(Number(limit) || 20, 1), 100);

    const skip = (currentPage - 1) * perPage;

    // Sorting
    let sortOption = {};

    switch (sort) {
      case "oldest":
        sortOption = {
          createdAt: 1,
        };
        break;

      case "updated":
        sortOption = {
          updatedAt: -1,
        };
        break;

      case "newest":
      default:
        sortOption = {
          createdAt: -1,
        };
        break;
    }

    const [ads, totalAds] = await Promise.all([
      Ad.find(filter).sort(sortOption).skip(skip).limit(perPage).lean(),

      Ad.countDocuments(filter),
    ]);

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
