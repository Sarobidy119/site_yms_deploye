import express from "express";
import cors from "cors";
import path from "path";
import { UPLOADS_DIR, ensureUploadsDirectories } from "./config/uploads";
import { authRoutes } from "./routes/authRoutes";
import { dashboardRoutes } from "./routes/dashboardRoutes";
import { serviceRoutes } from "./routes/serviceRoutes";
import { getPublicServices } from "./controllers/serviceController";
import { opportunityRoutes } from "./routes/opportunityRoutes";
import { getPublicOpportunities } from "./controllers/opportunityController";
import { formationRoutes } from "./routes/formationRoutes";
import { getPublicFormations } from "./controllers/formationController";
import { eventRoutes } from "./routes/eventRoutes";
import { getPublicEvents } from "./controllers/eventController";
import { partnerRoutes } from "./routes/partnerRoutes";
import { contactRoutes } from "./routes/contactRoutes";
import { mediaRoutes } from "./routes/mediaRoutes";
import { heroRoutes } from "./routes/heroRoutes";
import { getPublicHero } from "./controllers/publicHeroController";
import { aboutRoutes, adminAboutRoutes } from "./routes/aboutRoutes";
import { becomePartnerRoutes } from "./routes/becomePartnerRoutes";
import { publicPartnerRoutes } from "./routes/publicPartnerRoutes";
import { profileRoutes } from "./routes/profileRoutes"; 
import { teamMemberRoutes } from "./routes/teamMemberRoutes";
import { getAllTeamMembers } from "./controllers/teamMemberController"; // <- 1. IMPORT ICI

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

// Distribution des fichiers statiques d'uploads
ensureUploadsDirectories();
app.use("/uploads", express.static(UPLOADS_DIR));

// Endpoint de santé
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Backend YMS opérationnel" });
});

// Routes API publiques
app.get("/api/hero", getPublicHero);
app.get("/api/services", getPublicServices);
app.get("/api/opportunities", getPublicOpportunities);
app.get("/api/formations", getPublicFormations);
app.get("/api/events", getPublicEvents);
app.get("/api/team", getAllTeamMembers);
app.use("/api/contact", contactRoutes);
app.use("/api", publicPartnerRoutes);
app.use("/api/about", aboutRoutes);

// Routes API d'administration
app.use("/api/admin/auth", authRoutes);
app.use("/api/admin/dashboard", dashboardRoutes);
app.use("/api/admin/services", serviceRoutes);
app.use("/api/admin/opportunities", opportunityRoutes);
app.use("/api/admin/formations", formationRoutes);
app.use("/api/admin/events", eventRoutes);
app.use("/api/admin/partners", partnerRoutes);
app.use("/api/admin/media", mediaRoutes);
app.use("/api/admin/hero", heroRoutes);
app.use("/api/admin/about", adminAboutRoutes);
app.use("/api/admin/become-partner", becomePartnerRoutes);
app.use("/api/admin/profile", profileRoutes);
app.use("/api/admin/team", teamMemberRoutes);
