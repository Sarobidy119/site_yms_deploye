import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { fetchAbout } from '@/services/aboutService';
import type { AboutFormData } from '@/interfaces/about.types';
import teamPhoto from '@/assets/home-about-bg.jpg';
import './AboutSection.css';

export const AboutSection: React.FC = () => {
  const [aboutData, setAboutData] = useState<AboutFormData | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    fetchAbout()
      .then((data) => setAboutData(data))
      .catch((err) => console.warn('API About indisponible:', err));
  }, []);

  // Scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); }),
      { threshold: 0.15 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal-on-scroll');
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const title = aboutData?.titre || "L'Essence de YMS";
  const desc = aboutData?.description || "Youth Malagasy Service révèle, forme et propulse les jeunes talents de Madagascar. Nous transformons le potentiel brut en compétences professionnelles concrètes et en opportunités réelles.";

  // Forcer l'utilisation de la photo d'équipe pour l'accueil (ignore l'image de l'API si c'est le logo)
  const imgSrc = teamPhoto;

  return (
    <section className="yms-about-section" ref={sectionRef}>
      {/* Décoration de fond */}
      <div className="yms-about-bg-glow" />
      <div className="yms-about-dots-pattern" />

      <div className="yms-about-inner">

        {/* COLONNE GAUCHE : Image */}
        <div className="yms-about-img-col reveal-on-scroll">
          <div className="yms-about-img-frame">
            <img
              src={imgSrc}
              alt="Équipe YMS"
              className="yms-about-img"
              onError={(e) => { (e.target as HTMLImageElement).src = teamPhoto; }}
            />
            <div className="yms-about-img-overlay" />
          </div>
          {/* Badge flottant */}
          <div className="yms-about-float-badge">
            <span className="yms-about-float-num">100<span>+</span></span>
            <span className="yms-about-float-label">Jeunes accompagnés</span>
          </div>
        </div>

        {/* COLONNE DROITE : Texte */}
        <div className="yms-about-text-col">
          <div className="reveal-on-scroll">
            <span className="yms-section-badge">À PROPOS DE NOUS</span>
          </div>
          <h2 className="yms-about-section-title reveal-on-scroll">
            {title.split(' ').slice(0, 3).join(' ')}{' '}
            <span className="text-gold">{title.split(' ').slice(3).join(' ') || 'YMS'}</span>
          </h2>
          <div className="yms-about-gold-line reveal-on-scroll" />
          <p className="yms-about-section-desc reveal-on-scroll">{desc}</p>

          {/* Stats en ligne */}
          <div className="yms-about-stats reveal-on-scroll">
            {[
              { num: '5+', label: 'Ans d\'expérience' },
              { num: '20+', label: 'Partenaires' },
              { num: '100+', label: 'Jeunes formés' },
            ].map((s, i) => (
              <div key={i} className="yms-about-stat-item">
                <span className="yms-about-stat-num">{s.num}</span>
                <span className="yms-about-stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="reveal-on-scroll">
            <Link to="/a-propos" className="yms-about-cta">
              En savoir plus
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
