import React, { useState, useRef, useEffect } from 'react';
import './AboutTeam.css';

interface TeamMember {
  id: number;
  nom: string;
  prenom: string;
  poste: string;
  photo?: string | null;
  linkedin?: string | null;
  bio?: string | null;
  ordre: number;
  statut: boolean;
}

export const AboutTeam: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Tester l'endpoint d'abord, fallback automatique si besoin
        let response = await fetch('http://localhost:4000/api/team'); 
        if (response.status === 404) {
          response = await fetch('http://localhost:4000/api/team-members');
        }

        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data: TeamMember[] = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Format de données reçu invalide');
        }
        
        // Conserver les membres actifs
        const activeMembers = data.filter((m) => m.statut !== false);
        setMembers(activeMembers);

        // Sélectionner l'élément du milieu
        if (activeMembers.length > 0) {
          const middleIndex = Math.floor(activeMembers.length / 2);
          setActiveIndex(middleIndex);
        }
      } catch (err: any) {
        console.error('Détails de l’erreur API:', err);
        setError(err.message || 'Impossible de charger l\'équipe');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMembers();
  }, []);

  // Déclencher le centrage automatique une fois les cartes créées dans le DOM
  useEffect(() => {
    if (members.length > 0 && !isLoading) {
      const timer = setTimeout(() => {
        cardRefs.current[activeIndex]?.scrollIntoView({
          behavior: 'auto', // 'auto' pour un centrage instantané dès le chargement
          block: 'nearest',
          inline: 'center'
        });
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [members, isLoading, activeIndex]);

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    cardRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
    });
  };

  if (isLoading) {
    return (
      <section className="yms-team-section">
        <div className="yms-team-container" style={{ textAlign: 'center', color: '#fff', padding: '50px 0' }}>
          Chargement de l'équipe...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="yms-team-section">
        <div className="yms-team-container" style={{ textAlign: 'center', color: '#ff4d4d', padding: '50px 0' }}>
          <p>Erreur lors de la récupération des membres ({error})</p>
        </div>
      </section>
    );
  }

  if (members.length === 0) {
    return (
      <section className="yms-team-section">
        <div className="yms-team-container" style={{ textAlign: 'center', color: '#fff', padding: '50px 0' }}>
          Aucun membre d'équipe actif à afficher.
        </div>
      </section>
    );
  }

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
            const offset = index - activeIndex;

            const fullName = `${m.prenom} ${m.nom}`;
            const avatarUrl = m.photo
              ? (m.photo.startsWith('http') ? m.photo : `http://localhost:4000${m.photo}`)
              : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';

            return (
              <div 
                key={m.id || index} 
                ref={(el) => (cardRefs.current[index] = el)}
                className={`yms-team-card ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(index)}
                style={{
                  '--offset': offset,
                  '--abs-offset': Math.abs(offset)
                } as React.CSSProperties}
              >
                <div className="yms-team-img-wrapper">
                  <img src={avatarUrl} alt={fullName} className="yms-team-avatar" />
                  <div className="yms-avatar-border-glow" />
                </div>
                
                <div className="yms-team-info-overlay">
                  <h3 className="yms-team-name">{fullName}</h3>
                  <span className="yms-team-role">{m.poste}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* INDICATEURS DE NAVIGATION */}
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