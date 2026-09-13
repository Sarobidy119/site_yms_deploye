import React from 'react';
import './AboutSections.css';

interface Props {
  vision?: string | null;
}

export const AboutVision: React.FC<Props> = ({ vision }) => {
  return (
    <section className="yms-section section-dark">
      <div className="yms-grid-2">
        <div>
          <span className="yms-badge-gold">Perspectives</span>
          <h2 className="yms-vision-title">
            Notre <span className="text-gold">Vision</span>
          </h2>
          <p className="yms-vision-desc">
            {vision || "Description de la vision en attente de mise à jour."}
          </p>
        </div>

        <div className="yms-left-box" style={{ borderColor: 'var(--yms-gold)' }}>
          <h3 className="yms-vision-subtext">Horizons YMS</h3>
          <ul className="yms-vision-list">
            <li>✓ Écosystème national interconnecté</li>
            <li>✓ Accompagnement sur mesure des jeunes</li>
            <li>✓ Partenariats stratégiques durables</li>
          </ul>
        </div>
      </div>
    </section>
  );
};