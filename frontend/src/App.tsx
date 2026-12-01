import { useLocation } from "react-router-dom";

import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import { AppRoutes } from "@/routes/AppRoutes";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import { EventRegistrationProvider } from "@/context/EventRegistrationContext";
import { EventRegistrationModal } from "@/components/EventRegistrationModal/EventRegistrationModal";

export function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <AdminAuthProvider>
      <EventRegistrationProvider>
        <div className="app-shell">
          {!isAdminRoute && (
            <>
              <ScrollProgress />
              <Navbar />
            </>
          )}

          <AppRoutes />

          {!isAdminRoute && <Footer />}
          {!isAdminRoute && <EventRegistrationModal />}
        </div>
      </EventRegistrationProvider>
    </AdminAuthProvider>
  );
}
