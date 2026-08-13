import React, { useEffect, useState } from 'react';
import './PartnersSection.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export interface PartnerData {
  id: number;
  nom: string;
  description?: string | null;
  logo?: string | null;
  siteWeb?: string | null;
  ordre?: number;
  statut?: string;
}

const DEFAULT_PARTNERS: PartnerData[] = [
  { id: 1, nom: 'Ministère de la Jeunesse', siteWeb: 'https://www.jeunesse-sports.gov.mg' },
  { id: 2, nom: 'Tech Madagascar' },
  { id: 3, nom: 'Alliance Entrepreneur' },
  { id: 4, nom: 'Impact Lab' },
  { id: 5, nom: "Innov' Madagascar" },
];

function formatMediaUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export const PartnersSection: React.FC = () => {
  const [partners, setPartners] = useState<PartnerData[]>(DEFAULT_PARTNERS);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token');
        const headers: HeadersInit = { 'Content-Type': 'application/json' };

        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_BASE_URL}/api/admin/partners`, {
          method: 'GET',
          headers,
        });

        if (response.ok) {
          const data: PartnerData[] = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const activePartners = data.filter((p) => !p.statut || p.statut === 'ACTIF');
            if (activePartners.length > 0) {
              setPartners(activePartners);
            }
          }
        }
      } catch (error) {
        console.error("Erreur de récupération des partenaires :", error);
      }
    };

    fetchPartners();
  }, []);

  return (
    <section className="yms-partners-section">
      <div className="yms-partners-container">
        
        {/* En-tête de section */}
        <div className="yms-partners-header">
          <span className="yms-partners-badge">NOS ALLIÉS</span>
          <h2 className="yms-partners-title">NOS PARTENAIRES</h2>
          <div className="yms-partners-gold-line"></div>
        </div>

        {/* Grille des Cartes */}
        <div className="yms-partners-grid">
          {partners.map((partner, index) => {
            const cardContent = (
              <div className="yms-partner-box">
                {partner.logo ? (
                  <img
                    src={formatMediaUrl(partner.logo)}
                    alt={partner.nom}
                    className="yms-partner-img"
                  />
                ) : (
                  <div className="yms-partner-text-wrapper">
                    <span className="yms-partner-icon-dot"></span>
                    <span className="yms-partner-name-text">{partner.nom}</span>
                  </div>
                )}
              </div>
            );

            return partner.siteWeb ? (
              <a
                key={partner.id || index}
                href={partner.siteWeb}
                target="_blank"
                rel="noopener noreferrer"
                className="yms-partner-card-link"
              >
                {cardContent}
              </a>
            ) : (
              <div key={partner.id || index} className="yms-partner-card-static">
                {cardContent}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default PartnersSection;