import React from 'react';
import './ServicesSection.css';

// SVG Icônes Minimalistes Dorées
const GraduationCapIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </svg>
);

const AwardIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6"/>
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);

const servicesData = [
  {
    id: 1,
    icon: <GraduationCapIcon />,
    title: "Formations & Ateliers",
    description: "Des programmes intensifs axés sur la pratique pour développer des compétences techniques et entrepreneuriales clés.",
  },
  {
    id: 2,
    icon: <BriefcaseIcon />,
    title: "Accompagnement Pro",
    description: "Un suivi personnalisé et du coaching stratégique pour concrétiser vos projets d'entreprise ou réussir votre insertion.",
  },
  {
    id: 3,
    icon: <AwardIcon />,
    title: "Réseau & Partenariats",
    description: "Mise en relation avec des mentors, des partenaires stratégiques et des opportunités d'orientation professionnelles.",
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section className="yms-services">
      <div className="yms-services-container">
        
        {/* En-tête */}
        <div className="yms-services-header">
          <h2 className="yms-services-title">SERVICES</h2>
          <div className="yms-services-divider"></div>
        </div>

        {/* Grille des Services */}
        <div className="yms-services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="yms-service-card">
              <div className="yms-service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="yms-service-card-title">{service.title}</h3>
              <p className="yms-service-card-description">{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;