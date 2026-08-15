import { Router } from "express";
import { getPublicPartners, getPublicBecomePartner } from "../controllers/publicPartnerController";

export const publicPartnerRoutes = Router();

// Pas de authMiddleware ici : routes accessibles à tout visiteur
publicPartnerRoutes.get("/partners", getPublicPartners);
publicPartnerRoutes.get("/become-partner", getPublicBecomePartner);