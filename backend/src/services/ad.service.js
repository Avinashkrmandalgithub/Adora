import Ad from "../models/Ad.model.js";
import { uploadImage } from "./cloudinary.service.js";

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

export const getAllAds = async () => {
  try {
    const ads = await Ad.find({
      status: "active",
    })
      .sort({ createdAt: -1 })
      .lean();

    return ads;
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
