import React from 'react';
import './ServicesSection.css';

interface ServiceCategory {
  title: string;
  badge: string;
  icon: string;
  items: string[];
}

const SERVICES_DATA: ServiceCategory[] = [
  {
    title: "Talents & Casting",
    badge: "Mannequinat & Acteurs",
    icon: "fas fa-user-astronaut",
    items: [
      "Agence de mannequinat",
      "Modèle photo",
      "Acteur / Actrice",
      "Hôte / Hôtesse événementiel",
      "Voix-off"
    ]
  },
  {
    title: "Production Audiovisuelle",
    badge: "Photo & Vidéo",
    icon: "fas fa-camera-retro",
    items: [
      "Photographie",
      "Vidéographie",
      "Montage vidéo",
      "Création de contenu"
    ]
  },
  {
    title: "Événementiel & Performance",
    badge: "Organisation & Danse",
    icon: "fas fa-calendar-star",
    items: [
      "Organisation événementielle",
      "Cours de danse"
    ]
  },
  {
    title: "Digital & Formation",
    badge: "Marketing & Design",
    icon: "fas fa-bullhorn",
    items: [
      "Community Manager",
      "Graphisme",
      "Formation"
    ]
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section className="yms-services-container">
      <div className="yms-services-max-width">
        
        {/* En-tête de la section */}
        <div className="yms-partners-header">
          <span className="yms-partners-badge">NOS PRESTATIONS</span>
          <h2 className="yms-partners-title">Services Proposés par YMS</h2>
          <div className="yms-partners-gold-line"></div>
        </div>

        {/* Grille des catégories de services */}
        <div className="yms-services-grid">
          {SERVICES_DATA.map((cat, idx) => (
            <div key={idx} className="yms-service-card">
              <div className="yms-service-card-header">
                <i className={`${cat.icon} yms-service-icon`} aria-hidden="true" />
                <span className="yms-service-category-badge">{cat.badge}</span>
                <h3 className="yms-service-card-title">{cat.title}</h3>
              </div>
              
              <ul className="yms-service-list">
                {cat.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="yms-service-item">
                    <i className="fas fa-check-circle yms-check-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;