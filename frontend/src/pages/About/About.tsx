import React, { useEffect, useState } from 'react';
import { fetchAbout } from '@/services/aboutService';
import './About.css';
import { AboutPresentation } from './sections/AboutPresentation';
import { AboutMission } from './sections/AboutMission';
import { AboutVision } from './sections/AboutVision';
import { AboutValues } from './sections/AboutValues';
import { AboutTeam } from './sections/AboutTeam';

export interface AboutData {
  id: string | number;
  titre: string;
  description: string;
  mission?: string | null;
  vision?: string | null;
  valeurs?: string | null;
  image?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

// ── Données statiques affichées immédiatement ─────────────────
const DEFAULT_DATA: AboutData = {
  id: 0,
  titre: 'À propos de Youth Malagasy Service',
  description:
    'Youth Malagasy Service, communément désignée sous le sigle YMS, est une startup malagasy spécialisée dans la révélation, la valorisation et l\'accompagnement des jeunes talents. Fondée sur la conviction que chaque jeune possède un potentiel unique, YMS s\'est donnée pour mission de transformer ces talents bruts en compétences professionnelles concrètes et en opportunités d\'insertion réelle.',
  mission: null,
  vision: null,
  valeurs: null,
  image: null,
};

export const About: React.FC = () => {
  // Affichage immédiat avec les données par défaut
  const [aboutData, setAboutData] = useState<AboutData>(DEFAULT_DATA);

  useEffect(() => {
    // Chargement silencieux en arrière-plan — pas d'écran de chargement
    fetchAbout()
      .then((data: AboutData) => {
        if (data) setAboutData(data);
      })
      .catch((err) => {
        // Erreur silencieuse : on garde les données par défaut
        console.warn('API About indisponible, affichage des données par défaut.', err);
      });
  }, []);

  return (
    <div className="yms-about-page">
      {/* 1. Présentation */}
      <AboutPresentation
        titre={aboutData.titre}
        description={aboutData.description}
        image={aboutData.image}
      />

      {/* 2. Notre Mission */}
      <AboutMission mission={aboutData.mission} />

      {/* 3. Notre Vision */}
      <AboutVision vision={aboutData.vision} />

      {/* 4. Nos Valeurs */}
      <AboutValues valeurs={aboutData.valeurs} />

      {/* 5. Notre Équipe */}
      <AboutTeam />
    </div>
  );
};

export default About;
