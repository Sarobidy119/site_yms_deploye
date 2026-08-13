import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAbout } from '@/services/aboutService';
import type { AboutFormData } from '@/interfaces/about.types';
import './AboutSection.css';

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=90&auto=format&fit=crop";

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
  const imageSrc = aboutData?.image 
    ? `http://localhost:4000${aboutData.image}` 
    : DEFAULT_IMAGE;

  if (isLoading) {
    return (
      <section className="yms-about-container">
        <div className="yms-about-max-width">
          <p style={{ color: '#fff', textAlign: 'center', width: '100%' }}>Chargement...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="yms-about-container">
      <div className="yms-about-max-width">
        
        {/* En-tête centré en haut */}
        <div className="yms-partners-header">
          <span className="yms-partners-badge">COLLABORATIONS</span>
          <h2 className="yms-partners-title">A Propos</h2>
          <div className="yms-partners-gold-line"></div>
        </div>

        {/* Contenu principal : Image à gauche, Texte à droite */}
        <div className="yms-about-wrapper">
          
          {/* Colonne Gauche : Image avec coins arrondis inversés */}
          <div className="yms-about-left">
            <div className="yms-image-frame">
              <img 
                src={imageSrc} 
                alt={title} 
                className="yms-about-image" 
                loading="lazy"
              />
            </div>
          </div>

          {/* Colonne Droite : Titre dynamique, description et bouton */}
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