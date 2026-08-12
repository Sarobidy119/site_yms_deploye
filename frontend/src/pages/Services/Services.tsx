import { useEffect, useState } from "react";
import { ServiceHero } from "./sections/ServiceHero";
import { ExpertisePoles } from "./sections/ExpertisePoles";
import { ProcessSteps } from "./sections/ProcessSteps";
import { WhyUs } from "./sections/WhyUs";
import { ServicesCta } from "./sections/ServicesCta";
import servicesIntroVideo from "@/assets/services-intro.mp4";
import "./Services.css";

// Cette valeur est déterminée une seule fois au chargement du document.
// Ainsi, une navigation interne vers /services ne relance pas la vidéo.
let isInitialServicesLoad = window.location.pathname === "/services";

export function Services() {
  const [isIntroVisible, setIsIntroVisible] = useState(() => isInitialServicesLoad);

  useEffect(() => {
    isInitialServicesLoad = false;
  }, []);

  return (
    <main className="services-page">
      {isIntroVisible && (
        <div className="services-intro" role="presentation">
          <video
            className="services-intro__video"
            src={servicesIntroVideo}
            autoPlay
            muted
            playsInline
            onEnded={() => setIsIntroVisible(false)}
            onError={() => setIsIntroVisible(false)}
          />
        </div>
      )}
      <ServiceHero />
      <ExpertisePoles />
      <ProcessSteps />
      <WhyUs />
      <ServicesCta />
    </main>
  );
}
