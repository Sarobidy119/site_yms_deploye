import { Router, type NextFunction, type Request, type Response } from "express";
import multer from "multer";
import {
  createEventRegistration,
  getAllEventRegistrations,
  updateEventRegistrationStatus,
  deleteEventRegistration,
} from "../controllers/eventRegistrationController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { uploadImage } from "../middlewares/uploadMiddleware";

function handlePortraitUpload(req: Request, res: Response, next: NextFunction) {
  uploadImage.single("portrait")(req, res, (err: unknown) => {
    if (!err) {
      next();
      return;
    }

    if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
      res.status(400).json({ message: "L'image portrait ne doit pas dépasser 5 Mo." });
      return;
    }

    const message = err instanceof Error ? err.message : "Image portrait invalide.";
    res.status(400).json({ message });
  });
}

export const publicEventRegistrationRoutes = Router();
publicEventRegistrationRoutes.post("/", handlePortraitUpload, createEventRegistration);

export const adminEventRegistrationRoutes = Router();
adminEventRegistrationRoutes.use(authMiddleware);
adminEventRegistrationRoutes.get("/", getAllEventRegistrations);
adminEventRegistrationRoutes.patch("/:id/status", updateEventRegistrationStatus);
adminEventRegistrationRoutes.delete("/:id", deleteEventRegistration);
