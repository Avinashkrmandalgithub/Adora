import express from "express";
import {
  createAdController,
  getAdByIdController,
  getAllAdsController,
  getMyAdsController,
} from "../controllers/ad.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

import upload from "../config/multer.js";

const router = express.Router();

router.post("/", authMiddleware, upload.array("images", 5), createAdController);
router.get("/", getAllAdsController);
router.get("/my-ads", authMiddleware, getMyAdsController);
router.get("/:id", getAdByIdController);

export default router;
