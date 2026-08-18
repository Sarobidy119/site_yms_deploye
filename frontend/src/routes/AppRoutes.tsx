import { Route, Routes } from "react-router-dom";
import { Home } from "@/pages/Home/Home";
import { About } from "@/pages/About/About";
import { Services } from "@/pages/Services/Services";
import { Opportunity } from "@/pages/Opportunity/Opportunity";
import { Formation } from "@/pages/Formation/Formation";
import { Event } from "@/pages/Event/Event";
import  Partners  from "@/pages/Partners/Partners";
import { Contact } from "@/pages/Contact/Contact";

import { AdminLogin } from "@/pages/Admin/Login/AdminLogin";
import { AdminLayout } from "@/components/AdminLayout/AdminLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute/ProtectedRoute";
import { AdminDashboard } from "@/pages/Admin/Dashboard/AdminDashboard";
import { AdminServices } from "@/pages/Admin/Services/AdminServices";
import { AdminOpportunities } from "@/pages/Admin/Opportunities/AdminOpportunities"; 
import { AdminFormations } from "@/pages/Admin/Formations/AdminFormations";
import { AdminHero } from "@/pages/Admin/Hero/AdminHero"; // AJOUT
import { AdminAbout } from "@/pages/Admin/About/AdminAbout";
import { AdminPartners } from "@/pages/Admin/Partners/AdminPartners"; 
import { AdminEvents } from "@/pages/Admin/Events/AdminEvents";
import { AdminMedia } from "@/pages/Admin/Media/AdminMedia";
import { AdminProfile } from "@/pages/Admin/Profile/AdminProfile";
import { AdminTeam } from "@/pages/Admin/Team/AdminTeam";

/**
 * Table de routage de l'application.
 * Les routes /admin/* sont désormais imbriquées sous AdminLayout
 * (Sidebar indépendante du site public), protégées par ProtectedRoute,
 * sauf /admin/login qui reste accessible sans être connecté.
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* --- Site public --- */}
      <Route path="/" element={<Home />} />
      <Route path="/a-propos" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/opportunite" element={<Opportunity />} />
      <Route path="/formation" element={<Formation />} />
      <Route path="/evenement" element={<Event />} />
      <Route path="/partenaires" element={<Partners />} />
      <Route path="/contact" element={<Contact />} />

      {/* --- Admin --- */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="opportunities" element={<AdminOpportunities />} />
        <Route path="formations" element={<AdminFormations />} />
        <Route path="hero" element={<AdminHero />} /> {/* AJOUT */}
        <Route path="about" element={<AdminAbout />} /> {/* AJOUT */} 
        <Route path="partners" element={<AdminPartners />} />
        <Route path="events" element={<AdminEvents />} />
        <Route path="media" element={<AdminMedia />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="team" element={<AdminTeam />} />
        {/* Les autres pages (hero, about, services...) seront ajoutées ici au fur et à mesure */}
      </Route>
    </Routes>
  );
}