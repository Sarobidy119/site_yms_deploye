import React from 'react';
import './AboutTeam.css';

export const AboutTeam: React.FC = () => {
  const members = [
    { 
      name: 'Équipe Dirigeante', 
      role: 'Coordination & Vision', 
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' 
    },
    { 
      name: 'Pôle Formation', 
      role: 'Mentorat & Ateliers', 
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' 
    },
    { 
      name: 'Pôle Partenariats', 
      role: 'Relations Entreprises', 
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' 
    },
    { 
      name: 'Équipe Technique', 
      role: 'Développement & Innovation', 
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' 
    }
  ];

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

        {/* GRILLE D'ÉQUIPE */}
        <div className="yms-team-grid">
          {members.map((m, i) => (
            <div key={i} className="yms-team-card">
              <div className="yms-team-avatar-wrapper">
                <img src={m.img} alt={m.name} className="yms-team-avatar" />
                <div className="yms-avatar-border-glow" />
              </div>
              <div className="yms-team-info">
                <h3 className="yms-team-name">{m.name}</h3>
                <span className="yms-team-role">{m.role}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutTeam;