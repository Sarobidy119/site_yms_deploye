import React, { useState } from "react";
import { STATIC_TEAM_MEMBERS } from "@/data/about.data";
import "./AboutTeam.css";

const INITIAL_VISIBLE_COUNT = 4; // 4 premiers membres sur la première ligne

export const AboutTeam: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const hasMore = STATIC_TEAM_MEMBERS.length > INITIAL_VISIBLE_COUNT;
  const visibleMembers = showAll
    ? STATIC_TEAM_MEMBERS
    : STATIC_TEAM_MEMBERS.slice(0, INITIAL_VISIBLE_COUNT);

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
            engagée et résolument tournée vers l&apos;avenir de la jeunesse malagasy.
          </p>
        </div>

        {/* ── GRILLE DES MEMBRES ── */}
        <div className="yms-team-grid">
          {visibleMembers.map((m) => {
            const fullName = `${m.prenom} ${m.nom}`;

            return (
              <div key={m.id} className="yms-member-card">
                <div className="yms-member-photo-wrap">
                  <img
                    src={m.photo}
                    alt={fullName}
                    className="yms-member-photo"
                    loading="lazy"
                  />
                  <div className="yms-member-photo-ring" />
                </div>

                <div className="yms-member-info">
                  <h3 className="yms-member-name">{fullName}</h3>
                  <span className="yms-member-role">{m.poste}</span>
                </div>

                {m.linkedin && (
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yms-member-linkedin"
                    aria-label={`LinkedIn de ${fullName}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                )}

                <div className="yms-member-gold-bar" />
              </div>
            );
          })}
        </div>

        {/* ── BOUTON VOIR PLUS / VOIR MOINS EN BAS ── */}
        {hasMore && (
          <div className="yms-team-toggle-wrap">
            <button
              type="button"
              className={`yms-team-toggle-btn ${showAll ? "is-expanded" : ""}`}
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
            >
              <span>{showAll ? "Voir moins" : "Voir plus"}</span>
              <span className="yms-team-toggle-icon" aria-hidden="true">
                {showAll ? "↑" : "↓"}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutTeam;
