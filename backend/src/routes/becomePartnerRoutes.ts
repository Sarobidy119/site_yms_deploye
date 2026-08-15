import { Router } from "express";
import { getBecomePartner, updateBecomePartner } from "../controllers/becomePartnerController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const becomePartnerRoutes = Router();

becomePartnerRoutes.use(authMiddleware);
becomePartnerRoutes.get("/", getBecomePartner);
becomePartnerRoutes.put("/", updateBecomePartner);