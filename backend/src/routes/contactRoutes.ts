import { Router } from "express";
import { sendContactMessage } from "../controllers/contactController";

export const contactRoutes = Router();

// Route publique, PAS de authMiddleware ici
contactRoutes.post("/", sendContactMessage);