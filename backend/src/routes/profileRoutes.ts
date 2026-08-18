import { Router } from "express";
import { getProfile, updateProfile } from "../controllers/profileController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const profileRoutes = Router();

profileRoutes.use(authMiddleware);
profileRoutes.get("/", getProfile);
profileRoutes.put("/", updateProfile);