import { Route, Routes } from "react-router-dom";
import { Home } from "@/pages/Home/Home";
import { About } from "@/pages/About/About";
import { Services } from "@/pages/Services/Services";
import { Opportunity } from "@/pages/Opportunity/Opportunity";
import { Formation } from "@/pages/Formation/Formation";
import { Event } from "@/pages/Event/Event";
import { Partners } from "@/pages/Partners/Partners";
import { Contact } from "@/pages/Contact/Contact";
import { Admin } from "@/pages/Admin/Admin";

/**
 * Table de routage de l'application.
 * Chaque page du backlog (voir capture "toutes les pages à faire")
 * a sa route. La page d'administration reste accessible par URL
 * directe même si elle n'apparaît pas dans le menu public.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/a-propos" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/opportunite" element={<Opportunity />} />
      <Route path="/formation" element={<Formation />} />
      <Route path="/evenement" element={<Event />} />
      <Route path="/partenaires" element={<Partners />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}
