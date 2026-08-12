import React from 'react';
import './ActivitiesSection.css';

const activitiesData = [
  {
    id: 1,
    title: "Ateliers & Hackathons",
    category: "FORMATION PRATIQUE",
    description: "Des sessions intensives de codage, de design et de gestion de projet pour résoudre des défis locaux réels.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80&auto=format&fit=crop",
    date: "Reconnexion mensuelle"
  },
  {
    id: 2,
    title: "Programmes de Mentorat",
    category: "ACCOMPAGNEMENT",
    description: "Mise en relation directe entre étudiants, jeunes diplômés et professionnels expérimentés du secteur tech.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80&auto=format&fit=crop",
    date: "Suivi continu"
  },
  {
    id: 3,
    title: "Projets d'Impact Communautaire",
    category: "INNOVATION SOCIALE",
    description: "Développement d'applications et de solutions numériques à fort impact environnemental et social.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80&auto=format&fit=crop",
    date: "Projets annuels"
  }
];

export const ActivitiesSection: React.FC = () => {
  return (
    <section className="yms-activities">
      <div className="yms-activities-container">
        
        {/* En-tête */}
        <div className="yms-activities-header">
          <span className="yms-activities-subtitle">SUR LE TERRAIN</span>
          <h2 className="yms-activities-title">NOS ACTIVITÉS</h2>
          <div className="yms-activities-divider"></div>
        </div>

        {/* Grille des Cartes d'Activités */}
        <div className="yms-activities-grid">
          {activitiesData.map((activity) => (
            <article key={activity.id} className="yms-activity-card">
              <div className="yms-activity-image-wrapper">
                <img 
                  src={activity.image} 
                  alt={activity.title} 
                  className="yms-activity-image" 
                  loading="lazy"
                />
                <span className="yms-activity-badge">{activity.category}</span>
              </div>
              
              <div className="yms-activity-content">
                <span className="yms-activity-date">{activity.date}</span>
                <h3 className="yms-activity-card-title">{activity.title}</h3>
                <p className="yms-activity-description">{activity.description}</p>
                
                <div className="yms-activity-footer">
                  <span className="yms-activity-link">En savoir plus &rarr;</span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ActivitiesSection;