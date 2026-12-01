import { Router } from "express";
import {
  deleteContactMessage,
  getAllContactMessages,
  sendContactMessage,
  updateContactMessageStatus,
} from "../controllers/contactController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const contactRoutes = Router();
contactRoutes.post("/", sendContactMessage);

export const adminContactRoutes = Router();
adminContactRoutes.use(authMiddleware);
adminContactRoutes.get("/", getAllContactMessages);
adminContactRoutes.patch("/:id/status", updateContactMessageStatus);
adminContactRoutes.delete("/:id", deleteContactMessage);
