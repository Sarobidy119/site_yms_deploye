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

// Vrais partenaires institutionnels et locaux de Youth Malagasy Service (YMS) à Fianarantsoa
const REAL_YMS_PARTNERS: PartnerData[] = [
  { 
    id: 1, 
    nom: 'Ministère de la Jeunesse et des Sports (MJS)', 
    siteWeb: 'https://www.mjs.gov.mg' 
  },
  { 
    id: 2, 
    nom: 'Direction Régionale de la Jeunesse - Haute Matsiatra', 
    siteWeb: null 
  },
  { 
    id: 3, 
    nom: 'Alliance Française de Fianarantsoa', 
    siteWeb: 'https://www.alliancefr.mg' 
  },
  { 
    id: 4, 
    nom: 'Maison de la Culture Fianarantsoa', 
    siteWeb: null 
  },
  { 
    id: 5, 
    nom: 'Office Régional du Tourisme (ORTNY)', 
    siteWeb: null 
  },
];

function formatMediaUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export const PartnersSection: React.FC = () => {
  const [partners, setPartners] = useState<PartnerData[]>(REAL_YMS_PARTNERS);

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
        console.error("Erreur de récupération des partenaires YMS :", error);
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

        {/* Grille des Cartes Partenaires */}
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