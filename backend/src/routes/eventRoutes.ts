import { Router } from "express";
import {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const eventRoutes = Router();

eventRoutes.use(authMiddleware);

eventRoutes.get("/", getAllEvents);
eventRoutes.get("/:id", getEventById);
eventRoutes.post("/", createEvent);
eventRoutes.put("/:id", updateEvent);
eventRoutes.delete("/:id", deleteEvent);