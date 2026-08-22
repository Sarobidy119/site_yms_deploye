import { Router } from "express";
import { getAbout, updateAbout } from "../controllers/aboutController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const aboutRoutes = Router();
export const adminAboutRoutes = Router();

// GET public : tout le monde peut lire la page À propos
aboutRoutes.get("/", getAbout);

// PUT protégé : seul un admin connecté peut modifier
adminAboutRoutes.use(authMiddleware);
adminAboutRoutes.get("/", getAbout);
adminAboutRoutes.put("/", updateAbout);
