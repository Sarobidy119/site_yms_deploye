import React, { useEffect, useState, useRef } from 'react';
import { API_BASE_URL } from '@/config/api';
import './ActivitiesSection.css';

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

const REAL_YMS_ACTIVITIES: FormationData[] = [
  { id: 1, titre: "Casting & Shooting Modèle Photo", description: "Session de recrutement, tests de photogénie et création de book photo professionnel pour intégrer l'agence YMS.", formateur: "Équipe Photo YMS", duree: "1 Journée", lieu: "Fianarantsoa" },
  { id: 2, titre: "Formation Hôte & Hôtesse d'Événement", description: "Apprentissage des techniques d'accueil haut de gamme, du protocole VIP, de la communication et de la posture événementielle.", formateur: "Staff Événementiel YMS", duree: "1 Semaine", lieu: "En présentiel" },
  { id: 3, titre: "Atelier Runway Walking & Presta Scénique", description: "Entraînement intensif à la marche sur podium, la gestion du stress, le maintien du corps et l'expression scénique pour défilés.", formateur: "Coaches YMS", duree: "2 Semaines", lieu: "Studio YMS" },
  { id: 4, titre: "Cours de Danse & Expression Corporelle", description: "Perfectionnement du rythme, de la chorégraphie et de la présence sur scène pour la création de spectacles et prestations.", formateur: "Chorégraphe YMS", duree: "Session continue", lieu: "Fianarantsoa" },
];

const ICONS = ['◈', '✦', '◉', '⬡'];

export const ActivitiesSection: React.FC = () => {
  const [activities, setActivities] = useState<FormationData[]>(REAL_YMS_ACTIVITIES);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/formations`);
        if (response.ok) {
          const data: FormationData[] = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            const active = data.filter(f => !f.statut || ['ACTIF','PUBLIE','PUBLISHED'].includes(f.statut));
            if (active.length > 0) setActivities(active);
          }
        }
      } catch (e) { /* garde les données par défaut */ }
    };
    fetchActivities();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); }),
      { threshold: 0.12 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal-act');
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [activities]);

  return (
    <section className="yms-act-section" ref={sectionRef}>
      <div className="yms-act-bg-glow" />

      <div className="yms-act-inner">
        {/* Header */}
        <div className="yms-act-header reveal-act">
          <span className="yms-section-badge-act">NOS PROGRAMMES</span>
          <h2 className="yms-act-title">Activités & <span className="text-gold-act">Formations</span></h2>
          <p className="yms-act-subtitle">Des programmes concrets pour transformer les aspirations en compétences professionnelles.</p>
        </div>

        {/* Grid */}
        <div className="yms-act-grid">
          {activities.map((item, idx) => (
            <article
              key={item.id}
              className="yms-act-card reveal-act"
              style={{ transitionDelay: `${idx * 0.1}s`, animationDelay: `${idx * 0.6}s` }}
            >
              {/* Numéro watermark */}
              <span className="yms-act-watermark">0{idx + 1}</span>

              {/* Header card */}
              <div className="yms-act-card-top">
                <div className="yms-act-icon">{ICONS[idx % ICONS.length]}</div>
                {item.duree && <span className="yms-act-duration">{item.duree}</span>}
              </div>

              <h3 className="yms-act-card-title">{item.titre}</h3>
              <p className="yms-act-card-desc">{item.description}</p>

              {/* Meta */}
              <div className="yms-act-meta">
                {item.formateur && (
                  <span className="yms-act-meta-item">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    {item.formateur}
                  </span>
                )}
                {item.lieu && (
                  <span className="yms-act-meta-item">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {item.lieu}
                  </span>
                )}
              </div>

              {/* CTA */}
              <div className="yms-act-cta">
                {item.lienInscription ? (
                  <a href={item.lienInscription} target="_blank" rel="noopener noreferrer" className="yms-act-btn">
                    S'inscrire <span>→</span>
                  </a>
                ) : (
                  <a href="#contact" className="yms-act-btn-outline">
                    En savoir plus <span>→</span>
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
