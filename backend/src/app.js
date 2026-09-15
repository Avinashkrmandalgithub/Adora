import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";

import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/auth.route.js";
import adRoutes from "./routes/ad.routes.js";
import creditRoutes from "./routes/credit.routes.js";
import locationRoutes from "./routes/location.routes.js";
import reportRoutes from "./routes/report.routes.js";

import { getSitemap } from "./controllers/sitemap.controller.js";


const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    withCredentials: true,
  }),
);

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/ads", adRoutes);
app.use("/api/credits", creditRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/reports", reportRoutes);

app.get("/sitemap.xml", getSitemap);


app.use("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Adora API is running ❤️",
  });
});

export default app;
