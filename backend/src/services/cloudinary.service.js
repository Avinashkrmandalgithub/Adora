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
    if (!publicId) {
      throw new Error("Cloudinary publicId is required");
    }

    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
    });

    if (result.result !== "ok" && result.result !== "not found") {
      throw new Error(`Cloudinary image deletion failed: ${result.result}`);
    }

    return result;
  } catch (error) {
    console.error(`❌ Cloudinary delete error for ${publicId}:`, error);

    throw error;
  }
};
