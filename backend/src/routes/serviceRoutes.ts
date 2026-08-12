import { Router } from "express";
import {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from "../controllers/serviceController";
import { authMiddleware } from "../middlewares/authMiddleware"; // AJOUT

export const serviceRoutes = Router();

serviceRoutes.use(authMiddleware); // AJOUT — protège toutes les routes ci-dessous

serviceRoutes.get("/", getAllServices);
serviceRoutes.get("/:id", getServiceById);
serviceRoutes.post("/", createService);
serviceRoutes.put("/:id", updateService);
serviceRoutes.delete("/:id", deleteService);