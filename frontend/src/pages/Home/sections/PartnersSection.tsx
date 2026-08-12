import React from 'react';
import './PartnersSection.css';

// Structure des données partenaires
const partnersData = [
  { id: 1, name: 'Ministère de la Jeunesse' },
  { id: 2, name: 'Tech Madagascar' },
  { id: 3, name: 'Alliance Entrepreneur' },
  { id: 4, name: 'Impact Lab' },
  { id: 5, name: 'Innov\' Madagascar' },
];

export const PartnersSection: React.FC = () => {
  return (
    <section className="yms-partners">
      <div className="yms-partners-container">
        
        {/* En-tête de section */}
        <div className="yms-partners-header">
          <span className="yms-partners-subtitle">ILS NOUS FONT CONFIANCE</span>
          <h2 className="yms-partners-title">NOS PARTENAIRES</h2>
          <div className="yms-partners-divider"></div>
        </div>

        {/* Grille des Logos Partenaires */}
        <div className="yms-partners-grid">
          {partnersData.map((partner) => (
            <div key={partner.id} className="yms-partner-card">
              <div className="yms-partner-logo-placeholder">
                <span className="yms-partner-name">{partner.name}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PartnersSection;