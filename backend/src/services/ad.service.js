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
