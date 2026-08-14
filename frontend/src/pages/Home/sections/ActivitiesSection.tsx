import React, { useEffect, useState } from 'react';
import './ActivitiesSection.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export interface FormationData {
  id: number;
  titre: string;
  description: string;
  formateur?: string | null;
  date?: string | Date | null;
  duree?: string | null;
  lieu?: string | null;
  lienInscription?: string | null;
  statut?: string | null;
}

// Vraies activités & formations de Youth Malagasy Service (YMS)
const REAL_YMS_ACTIVITIES: FormationData[] = [
  {
    id: 1,
    titre: "Casting & Shooting Modèle Photo",
    description: "Session de recrutement, tests de photogénie et création de book photo professionnel pour intégrer l'agence YMS.",
    formateur: "Équipe Photo YMS",
    duree: "1 Journée",
    lieu: "Fianarantsoa"
  },
  {
    id: 2,
    titre: "Formation Hôte & Hôtesse d'Événement",
    description: "Apprentissage des techniques d'accueil haut de gamme, du protocole VIP, de la communication et de la posture événementielle.",
    formateur: "Staff Événementiel YMS",
    duree: "1 Semaine",
    lieu: "En présentiel"
  },
  {
    id: 3,
    titre: "Atelier Runway Walking & Presta Scénique",
    description: "Entraînement intensif à la marche sur podium, la gestion du stress, le maintien du corps et l'expression scénique pour défilés.",
    formateur: "Coaches YMS",
    duree: "2 Semaines",
    lieu: "Studio YMS"
  },
  {
    id: 4,
    titre: "Cours de Danse & Expression Corporelle",
    description: "Perfectionnement du rythme, de la chorégraphie et de la présence sur scène pour la création de spectacles et prestations.",
    formateur: "Chorégraphe YMS",
    duree: "Session continue",
    lieu: "Fianarantsoa"
  }
];

export const ActivitiesSection: React.FC = () => {
  const [activities, setActivities] = useState<FormationData[]>(REAL_YMS_ACTIVITIES);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token');
        const headers: HeadersInit = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const response = await fetch(`${API_BASE_URL}/api/admin/formations`, {
          method: 'GET',
          headers,
        });

        if (response.ok) {
          const data: FormationData[] = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const activeFormations = data.filter((f) => !f.statut || f.statut === 'ACTIF' || f.statut === 'PUBLIE');
            if (activeFormations.length > 0) setActivities(activeFormations);
          }
        }
      } catch (error) {
        console.error("Erreur de récupération des activités YMS :", error);
      }
    };
    fetchActivities();
  }, []);

  return (
    <section className="yms-act-text">
      <div className="yms-act-text-container">
        
        {/* En-tête centré */}
        <div className="yms-partners-header">
          <span className="yms-partners-badge">NOS PROGRAMMES</span>
          <h2 className="yms-partners-title">Activités & Formations</h2>
          <div className="yms-partners-gold-line"></div>
        </div>

        {/* Grille de cartes épurées */}
        <div className="yms-act-text-grid">
          {activities.map((item) => (
            <article key={item.id} className="yms-act-text-card">
              
              <div className="yms-act-text-header">
                <span className="yms-act-text-accent">/ YMS PROGRAM</span>
                {item.duree && (
                  <span className="yms-act-text-badge">{item.duree}</span>
                )}
              </div>

              <h3 className="yms-act-text-title">{item.titre}</h3>
              <p className="yms-act-text-desc">{item.description}</p>
              
              {/* Informations complémentaires */}
              <div className="yms-act-text-meta">
                {item.formateur && (
                  <span>
                    <i className="fas fa-user-tie yms-gold-icon" aria-hidden="true" /> {item.formateur}
                  </span>
                )}
                {item.lieu && (
                  <span>
                    <i className="fas fa-map-marker-alt yms-gold-icon" aria-hidden="true" /> {item.lieu}
                  </span>
                )}
              </div>

              {/* Bouton d'action */}
              <div className="yms-act-text-action">
                {item.lienInscription ? (
                  <a 
                    href={item.lienInscription} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="yms-act-text-btn"
                  >
                    S'inscrire ➔
                  </a>
                ) : (
                  <a href="#contact" className="yms-act-text-btn-outline">
                    En savoir plus ➔
                  </a>
                )}
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ActivitiesSection;