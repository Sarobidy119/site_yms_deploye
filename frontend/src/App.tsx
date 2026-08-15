import { useState } from "react";
import { useLocation } from "react-router-dom";

import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import { AppRoutes } from "@/routes/AppRoutes";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import introVideo from "@/assets/services-intro.mp4";

export function App() {
  const [isIntroVisible, setIsIntroVisible] = useState(true);

  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <AdminAuthProvider>
      <div className="app-shell">
        {!isAdminRoute && (
          <>
            {isIntroVisible && (
              <div className="app-intro" role="presentation">
                <video
                  className="app-intro__video"
                  src={introVideo}
                  autoPlay
                  muted
                  playsInline
                  onEnded={() => setIsIntroVisible(false)}
                  onError={() => setIsIntroVisible(false)}
                />
              </div>
            )}

            {!isIntroVisible && (
              <>
                <ScrollProgress />
                <Navbar />
              </>
            )}
          </>
        )}

        <AppRoutes />

        {!isAdminRoute && <Footer />}
      </div>
    </AdminAuthProvider>
  );
}