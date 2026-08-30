import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  console.log("Uploaded file:", {
    name: file.originalname,
    mimetype: file.mimetype,
  });

  const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];

  const extension = file.originalname
    .toLowerCase()
    .slice(file.originalname.lastIndexOf("."));

  if (
    file.mimetype.startsWith("image/") ||
    (file.mimetype === "application/octet-stream" &&
      allowedExtensions.includes(extension))
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};

const upload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 5,
  },

  fileFilter,
});

export default upload;
