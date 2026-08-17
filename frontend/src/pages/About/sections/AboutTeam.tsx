import React, { useState, useRef } from 'react';
import './AboutTeam.css';

export const AboutTeam: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(3); // Élément du milieu par défaut
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const members = [
    { id: 0, name: 'Équipe Dirigeante', role: 'Coordination & Vision', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' },
    { id: 1, name: 'Pôle Formation', role: 'Mentorat & Ateliers', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Pôle Partenariats', role: 'Relations Entreprises', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Équipe Technique', role: 'Développement & Innovation', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Pôle Communication', role: 'Médias & Stratégie', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80' },
    { id: 5, name: 'Pôle Événementiel', role: 'Organisation & Logistique', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' },
    { id: 6, name: 'Pôle Projets & Suivi', role: 'Gestion & Qualité', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80' }
  ];

  // Sélectionne et centre la carte au clic
  const handleSelect = (index: number) => {
    setActiveIndex(index);
    cardRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
    });
  };

  return (
    <section className="yms-team-section">
      <div className="yms-team-container">
        
        {/* EN-TÊTE */}
        <div className="yms-team-header">
          <span className="yms-badge-gold">LES VISAGES YMS</span>
          <h2 className="yms-team-title">
            Notre <span className="text-gold">Équipe</span>
          </h2>
        </div>

        {/* CARROUSEL D'ÉQUIPE */}
        <div className="yms-team-grid">
          {members.map((m, index) => {
            const isActive = activeIndex === index;
            // Calcul de l'éloignement par rapport à l'élément actif pour accentuer l'effet cuve
            const offset = index - activeIndex;

            return (
              <div 
                key={m.id} 
                ref={(el) => (cardRefs.current[index] = el)}
                className={`yms-team-card ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(index)}
                style={{
                  '--offset': offset,
                  '--abs-offset': Math.abs(offset)
                } as React.CSSProperties}
              >
                <div className="yms-team-img-wrapper">
                  <img src={m.img} alt={m.name} className="yms-team-avatar" />
                  <div className="yms-avatar-border-glow" />
                </div>
                
                <div className="yms-team-info-overlay">
                  <h3 className="yms-team-name">{m.name}</h3>
                  <span className="yms-team-role">{m.role}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* INDICATEURS DE NAVIGATION (POINTS) */}
        <div className="yms-dots-container">
          {members.map((_, idx) => (
            <button
              key={idx}
              className={`yms-dot ${activeIndex === idx ? 'active' : ''}`}
              onClick={() => handleSelect(idx)}
              aria-label={`Aller au membre ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutTeam;