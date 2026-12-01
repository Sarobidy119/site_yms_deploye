import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "@/pages/Home/Home";
import { About } from "@/pages/About/About";
import { Services } from "@/pages/Services/Services";
import { Opportunity } from "@/pages/Opportunity/Opportunity";
import { Formation } from "@/pages/Formation/Formation";
import { Event } from "@/pages/Event/Event";
import Partners from "@/pages/Partners/Partners";
import { Contact } from "@/pages/Contact/Contact";

import { AdminLogin } from "@/pages/Admin/Login/AdminLogin";
import { AdminLayout } from "@/components/AdminLayout/AdminLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute/ProtectedRoute";
import { AdminDashboard } from "@/pages/Admin/Dashboard/AdminDashboard";
import { AdminRegistrations } from "@/pages/Admin/Registrations/AdminRegistrations";
import { AdminContacts } from "@/pages/Admin/Contacts/AdminContacts";

/**
 * Table de routage de l'application.
 * Le site public fonctionne en 100 % statique (sauf les formulaires).
 * L'espace /admin regroupe le tableau de bord, les inscriptions et les messages de contact.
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

      {/* --- Admin simple (Tableau de bord, Inscriptions & Contact) --- */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="registrations" element={<AdminRegistrations />} />
        <Route path="contacts" element={<AdminContacts />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>
    </Routes>
  );
}
