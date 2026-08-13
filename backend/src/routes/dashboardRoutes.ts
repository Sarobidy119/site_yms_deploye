import { Router } from "express";
import { getDashboardStats } from "../controllers/dashboardController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const dashboardRoutes = Router();

dashboardRoutes.use(authMiddleware);
dashboardRoutes.get("/", getDashboardStats);