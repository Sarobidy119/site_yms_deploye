import React, { useEffect, useRef } from 'react';
import './ServicesSection.css';

interface ServiceCategory {
  title: string;
  badge: string;
  icon: string;
  items: string[];
}

const SERVICES_DATA: ServiceCategory[] = [
  { title: "Talents & Casting", badge: "Mannequinat & Acteurs", icon: "✦", items: ["Agence de mannequinat", "Modèle photo", "Acteur / Actrice", "Hôte / Hôtesse", "Voix-off"] },
  { title: "Production Audiovisuelle", badge: "Photo & Vidéo", icon: "◈", items: ["Photographie", "Vidéographie", "Montage vidéo", "Création de contenu"] },
  { title: "Événementiel & Performance", badge: "Organisation & Danse", icon: "◉", items: ["Organisation événementielle", "Cours de danse"] },
  { title: "Digital & Formation", badge: "Marketing & Design", icon: "⬡", items: ["Community Manager", "Graphisme", "Formation"] },
];

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); }),
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal-svc');
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="yms-svc-section" ref={sectionRef}>
      <div className="yms-svc-bg-circle" />

      <div className="yms-svc-inner">
        {/* Header */}
        <div className="yms-svc-header reveal-svc">
          <span className="yms-section-badge">NOS PRESTATIONS</span>
          <h2 className="yms-svc-title">Services <span className="text-gold">Proposés</span></h2>
          <p className="yms-svc-subtitle">Des solutions complètes pour révéler et propulser les jeunes talents malagasy.</p>
        </div>

        {/* Grid */}
        <div className="yms-svc-grid">
          {SERVICES_DATA.map((cat, idx) => (
            <div
              key={idx}
              className="yms-svc-card reveal-svc"
              style={{ transitionDelay: `${idx * 0.12}s` }}
            >
              <span className="yms-svc-num">0{idx + 1}</span>
              <div className="yms-svc-icon-box">{cat.icon}</div>
              <span className="yms-svc-badge">{cat.badge}</span>
              <h3 className="yms-svc-card-title">{cat.title}</h3>
              <div className="yms-svc-divider" />
              <div className="yms-svc-tags">
                {cat.items.map((item, i) => (
                  <span key={i} className="yms-svc-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;