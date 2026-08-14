import { useState } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import { AppRoutes } from "@/routes/AppRoutes";
import introVideo from "@/assets/services-intro.mp4";

export function App() {
  const [isIntroVisible, setIsIntroVisible] = useState(true);

  return (
    <div className="app-shell">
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
      <AppRoutes />
      <Footer />
    </div>
  );
}
