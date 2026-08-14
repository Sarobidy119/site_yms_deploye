import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAbout } from '@/services/aboutService';
import type { AboutFormData } from '@/interfaces/about.types';

// Importation du logo par défaut
import logoYms from '@/assets/logo.png';

import './AboutSection.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const AboutSection: React.FC = () => {
  const [aboutData, setAboutData] = useState<AboutFormData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchAbout()
      .then((data) => setAboutData(data))
      .catch((err) => console.error("Erreur lors de la récupération de la page À propos :", err))
      .finally(() => setIsLoading(false));
  }, []);

  const title = aboutData?.titre || "L'Essence de YMS";

  // Construction sécurisée de l'URL de l'image
  const getInitialImageSrc = () => {
    if (!aboutData?.image) return logoYms;

    // Si l'URL renvoyée par l'API est déjà absolue (http/https)
    if (aboutData.image.startsWith('http://') || aboutData.image.startsWith('https://')) {
      return aboutData.image;
    }

    // Si c'est un chemin relatif (ex: /uploads/image.png)
    const cleanPath = aboutData.image.startsWith('/') ? aboutData.image : `/${aboutData.image}`;
    return `${API_BASE_URL}${cleanPath}`;
  };

  if (isLoading) {
    return (
      <section className="yms-about-container">
        <div className="yms-about-max-width">
          <p style={{ color: '#ffffff', textAlign: 'center', width: '100%' }}>Chargement...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="yms-about-container">
      <div className="yms-about-max-width">
        
        {/* En-tête centré */}
        <div className="yms-partners-header">
          <span className="yms-partners-badge">COLLABORATIONS</span>
          <h2 className="yms-partners-title">A Propos</h2>
          <div className="yms-partners-gold-line"></div>
        </div>

        {/* Contenu principal */}
        <div className="yms-about-wrapper">
          
          {/* Colonne Gauche : Image avec secours automatique sur le logo */}
          <div className="yms-about-left">
            <div className="yms-image-frame">
              <img 
                src={getInitialImageSrc()} 
                alt={title} 
                className="yms-about-image" 
                loading="lazy"
                onError={(e) => {
                  // Si l'image backend est introuvable (404), charge le logo local
                  const target = e.target as HTMLImageElement;
                  if (target.src !== logoYms) {
                    target.src = logoYms;
                  }
                }}
              />
            </div>
          </div>

          {/* Colonne Droite : Textes et Bouton */}
          <div className="yms-about-right">
            <h3 className="yms-about-big-title">{title}</h3>
            
            <p className="yms-about-intro">
              {aboutData?.description || 'YMS valorise et raconte le parcours des jeunes leaders malgaches, offrant une approche moderne pour élever le niveau technique et entrepreneurial.'}
            </p>

            <div className="yms-about-actions">
              <Link to="/a-propos" className="yms-about-btn">
                En savoir plus ➔
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;