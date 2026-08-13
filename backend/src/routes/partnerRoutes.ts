import { Router } from "express";
import {
  getAllPartners,
  getPartnerById,
  createPartner,
  updatePartner,
  deletePartner,
} from "../controllers/partnerController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const partnerRoutes = Router();

partnerRoutes.use(authMiddleware);

partnerRoutes.get("/", getAllPartners);
partnerRoutes.get("/:id", getPartnerById);
partnerRoutes.post("/", createPartner);
partnerRoutes.put("/:id", updatePartner);
partnerRoutes.delete("/:id", deletePartner);