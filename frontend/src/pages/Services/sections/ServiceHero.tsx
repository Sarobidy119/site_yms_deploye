import { NavLink } from "react-router-dom";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import "./ServiceHero.css";

export function ServiceHero() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.1);

  return (
    <section className="service-hero">
      <span className="service-hero__glow service-hero__glow--one" aria-hidden="true" />
      <span className="service-hero__glow service-hero__glow--two" aria-hidden="true" />
      <span className="service-hero__orbit service-hero__orbit--one" aria-hidden="true" />
      <span className="service-hero__orbit service-hero__orbit--two" aria-hidden="true" />

      <div
        ref={ref}
        className={`service-hero__inner ${isVisible ? "is-visible" : ""}`}
      >
        <div className="service-hero__copy">
          <span className="service-hero__eyebrow">Nos services</span>
          <h1 className="service-hero__title">Un service, une équipe,<span className="service-hero__title-accent"> mille possibilités</span></h1>
          <p className="service-hero__subtitle">De la mode à l&rsquo;événementiel, en passant par la création de contenu et la formation, Youth Malagasy Service accompagne la jeunesse malgache dans ses projets créatifs et professionnels.</p>
          <div className="service-hero__actions">
            <NavLink to="/contact" className="service-hero__cta">Discuter de votre projet <span aria-hidden="true">→</span></NavLink>
            <a href="#domaines" className="service-hero__secondary">Découvrir nos services</a>
          </div>
          <ul className="service-hero__highlights"><li><span>✦</span> Talents sélectionnés</li><li><span>◌</span> Équipe disponible</li><li><span>↗</span> Projets sur mesure</li></ul>
        </div>
        <div className="service-hero__visual" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1300&q=85" alt="" />
          <div className="service-hero__visual-card"><strong>14</strong><span>savoir-faire<br />réunis</span></div>
          <div className="service-hero__visual-badge">YMS<br /><small>Créatif · Pro</small></div>
        </div>
      </div>
    </section>
  );
}
