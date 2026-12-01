import React, { useEffect, useRef } from "react";
import { STATIC_PARTNERS } from "@/data/partners.data";
import "./PartnersSection.css";

export const PartnersSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const partners = STATIC_PARTNERS;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        }),
      { threshold: 0.15 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal-part");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const marqueePartners = [...partners, ...partners, ...partners];

  return (
    <section className="yms-part-section" ref={sectionRef}>
      <div className="yms-part-bg-glow" />

      <div className="yms-part-inner">
        <div className="yms-part-header reveal-part">
          <span className="yms-section-badge-part">RÉSEAU & CONFIANCE</span>
          <h2 className="yms-part-title">
            Nos <span className="text-gold-part">Partenaires</span>
          </h2>
          <p className="yms-part-subtitle">
            Ils nous accompagnent dans la réalisation de notre vision pour la jeunesse.
          </p>
        </div>
      </div>

      <div className="yms-part-ticker-wrapper reveal-part" style={{ transitionDelay: "0.1s" }}>
        <div className="yms-part-ticker-track">
          {marqueePartners.map((partner, index) => {
            const cardContent = (
              <div className="yms-part-card">
                {partner.logo ? (
                  <img src={partner.logo} alt={partner.nom} className="yms-part-img" />
                ) : (
                  <div className="yms-part-text-wrapper">
                    <span className="yms-part-dot" />
                    <span className="yms-part-name">{partner.nom}</span>
                  </div>
                )}
              </div>
            );

            return partner.siteWeb ? (
              <a
                key={`${partner.id}-${index}`}
                href={partner.siteWeb}
                target="_blank"
                rel="noopener noreferrer"
                className="yms-part-link"
              >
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

      <div className="yms-part-inner reveal-part" style={{ transitionDelay: "0.2s" }}>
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
