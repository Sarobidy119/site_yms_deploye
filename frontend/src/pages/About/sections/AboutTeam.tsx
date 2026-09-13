import React, { useState, useCallback } from 'react';
import { useEffect } from 'react';
import { API_BASE_URL } from '@/config/api';
import { resolveMediaUrl } from '@/utils/media';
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

const CARDS_PER_PAGE = 6; // 2 lignes × 3 colonnes

export const AboutTeam: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${API_BASE_URL}/team`);
        if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
        const data: TeamMember[] = await response.json();
        if (!Array.isArray(data)) throw new Error('Format de données invalide');
        setMembers(data.filter((m) => m.statut !== false));
      } catch (err: any) {
        setError(err.message || "Impossible de charger l'équipe");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMembers();
  }, []);

  const totalPages = Math.ceil(members.length / CARDS_PER_PAGE);
  const visibleMembers = members.slice(page * CARDS_PER_PAGE, (page + 1) * CARDS_PER_PAGE);

  const prev = useCallback(() => setPage((p) => Math.max(0, p - 1)), []);
  const next = useCallback(() => setPage((p) => Math.min(totalPages - 1, p + 1)), [totalPages]);

  const getAvatarUrl = (m: TeamMember) => {
    if (m.photo) {
      // resolveMediaUrl gère les URL absolues ET les chemins relatifs /uploads/...
      return resolveMediaUrl(m.photo);
    }
    const fullName = encodeURIComponent(`${m.prenom} ${m.nom}`);
    return `https://ui-avatars.com/api/?name=${fullName}&background=2c1408&color=c5983a&size=200&bold=true&font-size=0.4`;
  };

  if (isLoading) {
    return (
      <section className="yms-team-section">
        <div className="yms-team-inner">
          <div className="yms-team-loading">
            <div className="yms-loading-spinner" />
            <p>Chargement de l'équipe...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error || members.length === 0) {
    return (
      <section className="yms-team-section">
        <div className="yms-team-inner">
          <p className="yms-team-error">
            {error ?? 'Aucun membre actif à afficher.'}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="yms-team-section">
      <div className="yms-team-inner">

        {/* ── EN-TÊTE ── */}
        <div className="yms-team-header">
          <span className="yms-badge-gold">LES VISAGES YMS</span>
          <h2 className="yms-team-title">
            Notre <span className="text-gold">Équipe</span>
          </h2>
          <p className="yms-team-desc">
            Derrière chaque initiative de Youth Malagasy Service se cache une équipe passionnée,
            engagée et résolument tournée vers l'avenir de la jeunesse malagasy.
          </p>
        </div>

        {/* ── ZONE CARROUSEL ── */}
        <div className="yms-team-carousel-wrap">

          {/* Bouton précédent */}
          <button
            className="yms-carousel-btn yms-carousel-btn--prev"
            onClick={prev}
            disabled={page === 0}
            aria-label="Page précédente"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Grille 3×2 */}
          <div className="yms-team-grid">
            {visibleMembers.map((m, index) => {
              const fullName = `${m.prenom} ${m.nom}`;
              const avatarUrl = getAvatarUrl(m);

              return (
                <div key={m.id || index} className="yms-member-card">
                  {/* Photo */}
                  <div className="yms-member-photo-wrap">
                    <img
                      src={avatarUrl}
                      alt={fullName}
                      className="yms-member-photo"
                      onError={(e) => {
                        // Fallback si l'image échoue à charger
                        (e.target as HTMLImageElement).src =
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=2c1408&color=c5983a&size=200&bold=true`;
                      }}
                    />
                    <div className="yms-member-photo-ring" />
                  </div>

                  {/* Infos */}
                  <div className="yms-member-info">
                    <h3 className="yms-member-name">{fullName}</h3>
                    <span className="yms-member-role">{m.poste}</span>
                  </div>

                  {/* LinkedIn */}
                  {m.linkedin && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="yms-member-linkedin"
                      aria-label={`LinkedIn de ${fullName}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </a>
                  )}

                  <div className="yms-member-gold-bar" />
                </div>
              );
            })}
          </div>

          {/* Bouton suivant */}
          <button
            className="yms-carousel-btn yms-carousel-btn--next"
            onClick={next}
            disabled={page >= totalPages - 1}
            aria-label="Page suivante"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* ── INDICATEURS ── */}
        {totalPages > 1 && (
          <div className="yms-team-dots">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                className={`yms-team-dot ${i === page ? 'is-active' : ''}`}
                onClick={() => setPage(i)}
                aria-label={`Page ${i + 1}`}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default AboutTeam;
