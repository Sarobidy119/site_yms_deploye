import express from "express";
import cors from "cors";
import { authRoutes } from "./routes/authRoutes";
import { adminContactRoutes, contactRoutes } from "./routes/contactRoutes";
import { dashboardRoutes } from "./routes/dashboardRoutes";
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

// Routes d'administration légères (tableau de bord, inscriptions, messages contact)
app.use("/api/admin/auth", authRoutes);
app.use("/api/admin/dashboard", dashboardRoutes);
app.use("/api/admin/event-registrations", adminEventRegistrationRoutes);
app.use("/api/admin/contacts", adminContactRoutes);
