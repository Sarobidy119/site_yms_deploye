import { Router } from "express";
import { getHero, updateHero } from "../controllers/heroController";
import { updateAdminHeroContent } from "../controllers/adminHeroContentController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const heroRoutes = Router();

heroRoutes.use(authMiddleware);
heroRoutes.get("/", getHero);
heroRoutes.put("/", updateAdminHeroContent);
