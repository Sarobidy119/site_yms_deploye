import express from "express";
import cors from "cors";
import { authRoutes } from "./routes/authRoutes";
import { contactRoutes } from "./routes/contactRoutes";
import { getImageMedia } from "./controllers/mediaController";
import {
  publicEventRegistrationRoutes,
  adminEventRegistrationRoutes,
} from "./routes/eventRegistrationRoutes";

export const app = express();

// Configuration CORS complète
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// Endpoint de santé
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Backend YMS opérationnel" });
});

// Routes publiques légères (média portraits, contact, inscription événement)
app.get("/api/media/:id", getImageMedia);
app.use("/api/contact", contactRoutes);
app.use("/api/event-registrations", publicEventRegistrationRoutes);

// Routes d'administration dédiées uniquement à la gestion des inscriptions
app.use("/api/admin/auth", authRoutes);
app.use("/api/admin/event-registrations", adminEventRegistrationRoutes);
