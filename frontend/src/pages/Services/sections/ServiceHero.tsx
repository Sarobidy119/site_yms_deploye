import { NavLink } from "react-router-dom";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import "./ServiceHero.css";

export function ServiceHero() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.1);

  return (
    <section className="service-hero">
      <span className="service-hero__glow service-hero__glow--one" aria-hidden="true" />
      <span className="service-hero__glow service-hero__glow--two" aria-hidden="true" />

      <div
        ref={ref}
        className={`service-hero__inner ${isVisible ? "is-visible" : ""}`}
      >
        <span className="service-hero__eyebrow">Nos services</span>

        <h1 className="service-hero__title">
          Un service, une équipe,
          <span className="service-hero__title-accent"> mille possibilités</span>
        </h1>

        <p className="service-hero__subtitle">
          De la mode à l&rsquo;événementiel, en passant par la création de
          contenu et la formation, Youth Malagasy Service accompagne la
          jeunesse malgache dans ses projets créatifs et professionnels.
        </p>

        <NavLink to="/contact" className="service-hero__cta">
          Discuter de votre projet
        </NavLink>
      </div>
    </section>
  );
}
