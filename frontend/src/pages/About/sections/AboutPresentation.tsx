import React from 'react';
import { API_BASE_URL } from '@/config/api';
import './AboutPresentation.css';

interface Props {
  titre: string;
  description: string;
  image?: string | null;
}

export const AboutPresentation: React.FC<Props> = ({ titre, description, image }) => {
  // Prise en charge de l'image de l'admin avec fallback
  const imageUrl = image 
    ? (image.startsWith('http') ? image : `${API_BASE_URL.replace(/\/api$/, '')}${image}`)
    : '/default-about.jpg';

  return (
    <section className="yms-about-hero-container">
      {/* 1. FOND : Image de l'admin floutée */}
      <div 
        className="yms-about-bg-image" 
        style={{ backgroundImage: `url(${imageUrl})` }} 
      />

      {/* 2. EFFETS DÉCORATIFS : Cercles dorés & Masque sombre */}
      <div className="yms-about-bg-overlay" />
      <div className="yms-gold-circle-glow circle-top-left" />
      <div className="yms-gold-circle-glow circle-bottom-left" />

      {/* 3. CONTENU EN AVANT-PLAN */}
      <div className="yms-about-hero-content">
        
        {/* CÔTÉ GAUCHE : Textes */}
        <div className="yms-about-text-col">
          <h1 className="yms-about-title">{titre}</h1>

          <div className="yms-motto-bar">
            <span>Accompagner</span> • <span>Former</span> • <span className="text-gold">Propulser</span>
          </div>

          <p className="yms-about-description">
            {description}
          </p>

          <div className="yms-about-actions">
            <a href="#contact" className="yms-btn-gold-outline">
              Rejoignez-nous
            </a>
          </div>
        </div>

        {/* CÔTÉ DROIT : Photo de l'admin mise en valeur (Capsule Glass) */}
        <div className="yms-about-image-col">
          <div className="yms-hero-card-frame">
            <div className="yms-hero-card-inner">
              <img 
                src={imageUrl} 
                alt={titre} 
                className="yms-hero-featured-img"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutPresentation;
