import React from "react";
import { STATIC_ABOUT_DATA } from "@/data/about.data";
import "./About.css";
import { AboutPresentation } from "./sections/AboutPresentation";
import { AboutMission } from "./sections/AboutMission";
import { AboutVision } from "./sections/AboutVision";
import { AboutValues } from "./sections/AboutValues";
import { AboutTeam } from "./sections/AboutTeam";

export const About: React.FC = () => {
  return (
    <div className="yms-about-page">
      {/* 1. Présentation */}
      <AboutPresentation
        titre={STATIC_ABOUT_DATA.titre}
        description={STATIC_ABOUT_DATA.description}
      />

      {/* 2. Notre Mission */}
      <AboutMission mission={STATIC_ABOUT_DATA.mission} />

      {/* 3. Notre Vision */}
      <AboutVision vision={STATIC_ABOUT_DATA.vision} />

      {/* 4. Nos Valeurs */}
      <AboutValues valeurs={STATIC_ABOUT_DATA.valeurs} />

      {/* 5. Notre Équipe */}
      <AboutTeam />
    </div>
  );
};

export default About;
