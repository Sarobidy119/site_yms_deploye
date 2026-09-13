import React from 'react';
import heroBg from '../../../assets/about-hero-bg.jpg';
import './AboutPresentation.css';

interface Props {
  titre: string;
  description: string;
  image?: string | null;
}

export const AboutPresentation: React.FC<Props> = ({ titre, description }) => {
  // On force l'image de fond floutée (photo d'équipe) au lieu du logo de l'API
  const bgUrl = heroBg;

  return (
    <section className="yms-about-hero-container">

      {/* 1. FOND : photo d'équipe floutée */}
      <img
        src={bgUrl}
        alt=""
        aria-hidden="true"
        className="yms-about-bg-image"
        onError={(e) => { (e.target as HTMLImageElement).src = heroBg; }}
      />

      {/* 2. OVERLAY SOMBRE + dégradé doré */}
      <div className="yms-about-bg-overlay" />

      {/* 3. TACHES DE FLOU DORÉES */}
      <div className="yms-blur-spot yms-blur-spot--tl" />
      <div className="yms-blur-spot yms-blur-spot--br" />

      {/* 4. CERCLES DÉCORATIFS */}
      <div className="yms-gold-circle-glow circle-top-left" />
      <div className="yms-gold-circle-glow circle-bottom-left" />

      {/* 5. CONTENU CENTRÉ */}
      <div className="yms-about-hero-content-centered">

        <div className="yms-about-badge-row">
          <span className="yms-badge-about">À propos de nous</span>
        </div>

        <h1 className="yms-about-title">{titre}</h1>

        <div className="yms-motto-bar">
          <span>Accompagner</span>
          <span className="yms-motto-dot">•</span>
          <span>Former</span>
          <span className="yms-motto-dot">•</span>
          <span className="text-gold">Propulser</span>
        </div>

        <p className="yms-about-description">{description}</p>

        <div className="yms-about-actions">
          <a href="/#contact" className="yms-btn-gold-outline">
            Rejoignez-nous
          </a>
        </div>

      </div>
    </section>
  );
};

export default AboutPresentation;
