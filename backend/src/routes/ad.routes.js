import express from "express";
import {
  createAdController,
  deleteAdController,
  getAdByIdController,
  getAllAdsController,
  getMyAdsController,
  updateAdController,
} from "../controllers/ad.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

import upload from "../config/multer.js";
import { promoteAdController } from "../controllers/promotion.controller.js";

const router = express.Router();

router.post("/", authMiddleware, upload.array("images", 5), createAdController);
router.get("/", getAllAdsController);
router.get("/my-ads", authMiddleware, getMyAdsController);
router.get("/:id", getAdByIdController);

router.post("/:id/promote", authMiddleware, promoteAdController);

router.put(
  "/:id",
  authMiddleware,
  upload.array("images", 5),
  updateAdController,
);

router.delete("/:id", authMiddleware, deleteAdController);

export default router;
