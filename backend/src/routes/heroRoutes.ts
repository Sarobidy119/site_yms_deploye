import { Router } from "express";
import { getHero, updateHero } from "../controllers/heroController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const heroRoutes = Router();

heroRoutes.use(authMiddleware);
heroRoutes.get("/", getHero);
heroRoutes.put("/", updateHero);