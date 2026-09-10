import express from "express";
import { searchLocationsController } from "../controllers/location.controller.js";

const router = express.Router();

router.get("/search", searchLocationsController);

export default router;
