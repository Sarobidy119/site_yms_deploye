import { Router } from "express";
import { getAbout, updateAbout } from "../controllers/aboutController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const aboutRoutes = Router();

// 🔓 GET public : tout le monde peut lire la page À propos
aboutRoutes.get("/", getAbout);

// 🔒 PUT protégé : seul un admin connecté peut modifier
aboutRoutes.put("/", authMiddleware, updateAbout);