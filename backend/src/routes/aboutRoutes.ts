import { Router } from "express";
import { getAbout, updateAbout } from "../controllers/aboutController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const aboutRoutes = Router();

aboutRoutes.use(authMiddleware);
aboutRoutes.get("/", getAbout);
aboutRoutes.put("/", updateAbout);