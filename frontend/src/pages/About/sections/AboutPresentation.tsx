import React from 'react';
import './AboutPresentation.css';

export const AboutPresentation: React.FC = () => {
  return (
    <section className="yms-about-presentation">
      <div className="yms-about-grid">
        
        {/* Colonne Gauche : Texte & Titre */}
        <div className="yms-about-content">
          <h2 className="yms-about-title">
            Qui sommes-<span className="text-gold">nous ?</span>
          </h2>

          <div className="yms-about-motto">
            <span>Accompagner</span> • <span>Former</span> • <span className="text-gold">Propulser</span>
          </div>

          <p className="yms-about-lead">
            <strong className="text-white">Youth Malagasy Service (YMS)</strong> est une plateforme d'opportunités et de formation dédiée à la jeunesse de Madagascar.
          </p>

          <p className="yms-about-description">
            Inspirés par la richesse des talents locaux, nous agissons comme un tremplin pour développer vos compétences, vous offrir un accompagnement de qualité et concrétiser vos ambitions professionnelles et entrepreneuriales.
          </p>

          <div className="yms-about-actions">
            <a href="#services" className="btn-primary">
              Découvrir nos services
            </a>
            <a href="#contact" className="btn-secondary">
              Nous contacter
            </a>
          </div>
        </div>

        {/* Colonne Droite : Image Propre & Épurée */}
        <div className="yms-about-visual-wrapper">
          <div className="visual-frame">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80" 
              alt="Jeunesse YMS" 
              className="visual-img"
            />
            <div className="visual-overlay"></div>
            <div className="gold-accent-border"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutPresentation;