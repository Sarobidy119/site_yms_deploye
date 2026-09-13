import React from 'react';
import './AboutMission.css';

// 📁 Remonte de 3 dossiers (sections -> About -> pages -> src)
import groupImg from '../../../assets/partenaire-bg.jpg';

interface Props {
  mission?: string | null;
  logoUrl?: string;
}

export const AboutMission: React.FC<Props> = ({ mission }) => {
  return (
    <section className="yms-mission-section">
      <div className="yms-mission-container">
        
        {/* BLOC GAUCHE : Image de l'équipe */}
        <div className="yms-mission-image-wrapper">
          <div className="yms-mission-photo-card">
            <div className="yms-logo-glow" />
            <img 
              src={groupImg} 
              alt="YMS Équipe" 
              className="yms-mission-photo"
            />
          </div>
        </div>

        {/* BLOC DROIT : Contenu Texte */}
        <div className="yms-mission-content">
          <span className="yms-badge-gold">NOTRE OBJECTIF</span>
          
          <h2 className="yms-mission-title">
            Notre <span className="text-gold">Mission</span>
          </h2>

          <p className="yms-mission-description">
            {mission || 
              "Accompagner la jeunesse malagasy en lui offrant des opportunités de formation, des programmes de développement personnel et des services d'orientation adaptés pour favoriser son épanouissement et son intégration socio-professionnelle."}
          </p>

          {/* Points clés SANS icônes (puces dorées discrètes) */}
          <div className="yms-mission-features">
            <div className="yms-feature-item">
              <span className="gold-bullet">•</span>
              <span>Autonomisation des jeunes</span>
            </div>
            <div className="yms-feature-item">
              <span className="gold-bullet">•</span>
              <span>Formations & Leadership</span>
            </div>
            <div className="yms-feature-item">
              <span className="gold-bullet">•</span>
              <span>Projets Innovants</span>
            </div>
            <div className="yms-feature-item">
              <span className="gold-bullet">•</span>
              <span>Insertion professionnelle</span>
            </div>
          </div>

          <div className="yms-mission-action">
            <a href="#contact" className="yms-btn-gold">
              Rejoignez-nous
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutMission;