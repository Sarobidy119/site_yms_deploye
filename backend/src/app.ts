import express from "express";
import cors from "cors";
import path from "path"; // AJOUT
import { authRoutes } from "./routes/authRoutes";
import { dashboardRoutes } from "./routes/dashboardRoutes";
import { serviceRoutes } from "./routes/serviceRoutes";
import { getPublicServices } from "./controllers/serviceController";
import { opportunityRoutes } from "./routes/opportunityRoutes";
import { getPublicOpportunities } from "./controllers/opportunityController";
import { formationRoutes } from "./routes/formationRoutes";
import { eventRoutes } from "./routes/eventRoutes";
import { partnerRoutes } from "./routes/partnerRoutes";
import { contactRoutes } from "./routes/contactRoutes";
import { mediaRoutes } from "./routes/mediaRoutes"; 
import { heroRoutes } from "./routes/heroRoutes"; // AJOUT
import { aboutRoutes } from "./routes/aboutRoutes";
// AJOUT

export const app = express();

app.use(cors());
app.use(express.json());

// Sert les fichiers uploadés comme fichiers statiques accessibles par URL
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads"))); // AJOUT

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Backend YMS opérationnel" });
});

app.use("/api/admin/auth", authRoutes);
app.use("/api/admin/dashboard", dashboardRoutes);
app.get("/api/services", getPublicServices);
app.use("/api/admin/services", serviceRoutes);
app.get("/api/opportunities", getPublicOpportunities);
app.use("/api/admin/opportunities", opportunityRoutes);
app.use("/api/admin/formations", formationRoutes);
app.use("/api/admin/events", eventRoutes);
app.use("/api/admin/partners", partnerRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin/media", mediaRoutes); // AJOUT
app.use("/api/admin/hero", heroRoutes); // AJOUT
app.use("/api/admin/about", aboutRoutes)
