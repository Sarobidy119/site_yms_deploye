import { Router } from "express";
import {
  getAllOpportunities,
  getOpportunityById,
  createOpportunity,
  updateOpportunity,
  deleteOpportunity,
} from "../controllers/opportunityController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const opportunityRoutes = Router();

opportunityRoutes.use(authMiddleware);

opportunityRoutes.get("/", getAllOpportunities);
opportunityRoutes.get("/:id", getOpportunityById);
opportunityRoutes.post("/", createOpportunity);
opportunityRoutes.put("/:id", updateOpportunity);
opportunityRoutes.delete("/:id", deleteOpportunity);