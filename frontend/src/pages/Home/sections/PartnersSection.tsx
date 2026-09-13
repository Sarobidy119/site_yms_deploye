import React, { useEffect, useState, useRef } from 'react';
import { API_BASE_URL } from '@/config/api';
import './PartnersSection.css';

export interface PartnerData {
  id: number;
  nom: string;
  description?: string | null;
  logo?: string | null;
  siteWeb?: string | null;
  ordre?: number;
  statut?: string;
}

const REAL_YMS_PARTNERS: PartnerData[] = [
  { id: 1, nom: 'Ministère de la Jeunesse et des Sports', siteWeb: 'https://www.mjs.gov.mg' },
  { id: 2, nom: 'Direction Régionale de la Jeunesse', siteWeb: null },
  { id: 3, nom: 'Alliance Française de Fianarantsoa', siteWeb: 'https://www.alliancefr.mg' },
  { id: 4, nom: 'Maison de la Culture Fianarantsoa', siteWeb: null },
  { id: 5, nom: 'Office Régional du Tourisme', siteWeb: null },
];

function formatMediaUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export const PartnersSection: React.FC = () => {
  const [partners, setPartners] = useState<PartnerData[]>(REAL_YMS_PARTNERS);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/partners`);
        if (response.ok) {
          const data: { tous?: PartnerData[] } = await response.json();
          const active = (data.tous ?? []).filter((p) => !p.statut || p.statut === 'ACTIF');
          if (active.length > 0) setPartners(active);
        }
      } catch (error) { /* Fallback used */ }
    };
    fetchPartners();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); }),
      { threshold: 0.15 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal-part');
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [partners]);

  // Duplique les partenaires pour créer l'effet de boucle infinie du marquee
  const marqueePartners = [...partners, ...partners, ...partners];

  return (
    <section className="yms-part-section" ref={sectionRef}>
      <div className="yms-part-bg-glow" />

      <div className="yms-part-inner">
        {/* Header */}
        <div className="yms-part-header reveal-part">
          <span className="yms-section-badge-part">RÉSEAU & CONFIANCE</span>
          <h2 className="yms-part-title">Nos <span className="text-gold-part">Partenaires</span></h2>
          <p className="yms-part-subtitle">Ils nous accompagnent dans la réalisation de notre vision pour la jeunesse.</p>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="yms-part-ticker-wrapper reveal-part" style={{ transitionDelay: '0.1s' }}>
        <div className="yms-part-ticker-track">
          {marqueePartners.map((partner, index) => {
            const cardContent = (
              <div className="yms-part-card">
                {partner.logo ? (
                  <img src={formatMediaUrl(partner.logo)} alt={partner.nom} className="yms-part-img" />
                ) : (
                  <div className="yms-part-text-wrapper">
                    <span className="yms-part-dot" />
                    <span className="yms-part-name">{partner.nom}</span>
                  </div>
                )}
              </div>
            );

            return partner.siteWeb ? (
              <a key={`${partner.id}-${index}`} href={partner.siteWeb} target="_blank" rel="noopener noreferrer" className="yms-part-link">
                {cardContent}
              </a>
            ) : (
              <div key={`${partner.id}-${index}`} className="yms-part-static">
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats Row */}
      <div className="yms-part-inner reveal-part" style={{ transitionDelay: '0.2s' }}>
        <div className="yms-part-stats-row">
          <div className="yms-part-stat">
            <span className="yms-part-stat-num">50+</span>
            <span className="yms-part-stat-label">Projets Réalisés</span>
          </div>
          <div className="yms-part-stat-divider" />
          <div className="yms-part-stat">
            <span className="yms-part-stat-num">15+</span>
            <span className="yms-part-stat-label">Experts & Formateurs</span>
          </div>
          <div className="yms-part-stat-divider" />
          <div className="yms-part-stat">
            <span className="yms-part-stat-num">100%</span>
            <span className="yms-part-stat-label">Engagement</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
