import React, { useEffect, useState } from 'react';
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

export const About: React.FC = () => {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Utilise la variable d'environnement si elle existe, sinon retombe sur localhost
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

    fetch(`${API_URL}/api/about`)
      .then((res) => {
        if (!res.ok) throw new Error('Erreur de chargement');
        return res.json();
      })
      .then((data: AboutData) => {
        setAboutData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Erreur API About:', err);
        setError('Impossible de charger les informations.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0', color: '#dfb23f' }}>
        Chargement de la page À propos...
      </div>
    );
  }

  if (error || !aboutData) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0', color: '#ff4d4d' }}>
        {error || 'Données introuvables.'}
      </div>
    );
  }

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