import { Router } from "express";
import {
  getAllFormations,
  getFormationById,
  createFormation,
  updateFormation,
  deleteFormation,
} from "../controllers/formationController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const formationRoutes = Router();

formationRoutes.use(authMiddleware);

formationRoutes.get("/", getAllFormations);
formationRoutes.get("/:id", getFormationById);
formationRoutes.post("/", createFormation);
formationRoutes.put("/:id", updateFormation);
formationRoutes.delete("/:id", deleteFormation);