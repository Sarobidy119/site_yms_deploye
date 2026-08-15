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
          <h2 style={{ fontSize: '2.2rem', margin: '15px 0' }}>
            Notre <span className="text-gold">Vision</span>
          </h2>
          <p style={{ color: 'var(--yms-text-muted)', lineHeight: '1.8', fontSize: '1.05rem', whiteSpace: 'pre-line' }}>
            {vision || "Description de la vision en attente de mise à jour."}
          </p>
        </div>

        <div className="yms-left-box" style={{ background: 'linear-gradient(145deg, #161616 0%, #221d12 100%)', borderColor: 'var(--yms-gold)' }}>
          <h3 className="text-gold" style={{ fontSize: '1.3rem', marginBottom: '15px' }}>Horizons YMS</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#ddd', lineHeight: '2' }}>
            <li>✓ Écosystème national interconnecté</li>
            <li>✓ Accompagnement sur mesure des jeunes</li>
            <li>✓ Partenariats stratégiques durables</li>
          </ul>
        </div>
      </div>
    </section>
  );
};