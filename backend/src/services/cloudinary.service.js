import cloudinary from "../config/cloudinary.js";

export const uploadImage = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "Adora/ads",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          console.error("❌ CLOUDINARY UPLOAD ERROR:");
          console.error(error);
          reject(error);
          return;
        }

        console.log("✅ Cloudinary upload successful:");
        console.log(result.secure_url);

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      },
    );

    uploadStream.end(fileBuffer);
  });
};

export const deleteImage = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);

    return result;
  } catch (error) {
    console.error("❌ Cloudinary delete error:", error);
    throw error;
  }
};
