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
  image?: string | null;
  lienInscription?: string | null;
  statut?: string | null;
}

// Données par défaut épurées
const DEFAULT_ACTIVITIES: FormationData[] = [
  {
    id: 1,
    titre: "Ateliers & Hackathons",
    description: "Des sessions intensives de codage, de design et de gestion de projet pour résoudre des défis locaux réels."
  },
  {
    id: 2,
    titre: "Programmes de Mentorat",
    description: "Mise en relation directe entre étudiants, jeunes diplômés et professionnels expérimentés du secteur tech."
  },
  {
    id: 3,
    titre: "Projets d'Impact Communautaire",
    description: "Développement d'applications et de solutions numériques à fort impact environnemental et social."
  }
];

export const ActivitiesSection: React.FC = () => {
  const [activities, setActivities] = useState<FormationData[]>(DEFAULT_ACTIVITIES);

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
        console.error("Erreur de récupération des activités :", error);
      }
    };
    fetchActivities();
  }, []);

  return (
    <section className="yms-act-v3">
      <div className="yms-act-v3-container">
         {/* En-tête de section */}
        <div className="yms-partners-header">
          <span className="yms-partners-badge">Nos Initiatives</span>
          <h2 className="yms-partners-title">Activités & Formations</h2>
          <div className="yms-partners-gold-line"></div>
        </div>
        

        <div className="yms-act-v3-grid">
          {activities.map((item) => (
            <article key={item.id} className="yms-act-v3-card">
              <div className="yms-act-v3-asterisk">*</div>
              <div className="yms-act-v3-content">
                <h3 className="yms-act-v3-card-title">{item.titre}</h3>
                <p className="yms-act-v3-card-desc">{item.description}</p>
                
                {item.formateur && (
                  <div className="yms-act-v3-meta">
                    <span><strong>Formateur :</strong> {item.formateur}</span>
                  </div>
                )}

                <div className="yms-act-v3-action">
                  {item.lienInscription ? (
                    <a href={item.lienInscription} target="_blank" rel="noopener noreferrer" className="yms-act-v3-btn primary">
                      S'inscrire ➔
                    </a>
                  ) : (
                    <button className="yms-act-v3-btn secondary">En savoir plus ➔</button>
                  )}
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