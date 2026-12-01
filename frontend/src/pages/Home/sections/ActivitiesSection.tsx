import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { STATIC_FORMATIONS_RAW } from "@/data/formations.data";
import "./ActivitiesSection.css";

const ICONS = ["◈", "✦", "◉", "⬡"];

export const ActivitiesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const activities = STATIC_FORMATIONS_RAW;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        }),
      { threshold: 0.12 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal-act");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="yms-act-section" ref={sectionRef}>
      <div className="yms-act-bg-glow" />

      <div className="yms-act-inner">
        <div className="yms-act-header reveal-act">
          <span className="yms-section-badge-act">NOS PROGRAMMES</span>
          <h2 className="yms-act-title">
            Activités & <span className="text-gold-act">Formations</span>
          </h2>
          <p className="yms-act-subtitle">
            Des programmes concrets pour transformer les aspirations en compétences professionnelles.
          </p>
        </div>

        <div className="yms-act-grid">
          {activities.map((item, idx) => (
            <article
              key={item.id}
              className="yms-act-card reveal-act"
              style={{ transitionDelay: `${idx * 0.1}s`, animationDelay: `${idx * 0.6}s` }}
            >
              <span className="yms-act-watermark">0{idx + 1}</span>

              <div className="yms-act-card-top">
                <div className="yms-act-icon">{ICONS[idx % ICONS.length]}</div>
                {item.duree && <span className="yms-act-duration">{item.duree}</span>}
              </div>

              <h3 className="yms-act-card-title">{item.titre}</h3>
              <p className="yms-act-card-desc">{item.description}</p>

              <div className="yms-act-meta">
                {item.formateur && (
                  <span className="yms-act-meta-item">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    {item.formateur}
                  </span>
                )}
                {item.lieu && (
                  <span className="yms-act-meta-item">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {item.lieu}
                  </span>
                )}
              </div>

              <div className="yms-act-cta">
                {item.lienInscription ? (
                  item.lienInscription.startsWith("http") ? (
                    <a
                      href={item.lienInscription}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="yms-act-btn"
                    >
                      S&apos;inscrire <span>→</span>
                    </a>
                  ) : (
                    <Link to={item.lienInscription} className="yms-act-btn">
                      S&apos;inscrire <span>→</span>
                    </Link>
                  )
                ) : (
                  <Link to="/formation" className="yms-act-btn-outline">
                    En savoir plus <span>→</span>
                  </Link>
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
