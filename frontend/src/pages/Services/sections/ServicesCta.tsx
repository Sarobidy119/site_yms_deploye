import { NavLink } from "react-router-dom";
import { CONTACT_INFO } from "@/config/contactInfo";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import "./ServicesCta.css";

export function ServicesCta() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.2);

  return (
    <section className="services-cta">
      <div
        ref={ref}
        className={`services-cta__panel services-page__inner ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <h2 className="services-cta__title">Un projet en tête ? Parlons-en.</h2>
        <p className="services-cta__text">
          Que ce soit pour un shooting, un événement ou une formation, notre
          équipe est prête à vous accompagner.
        </p>

        <div className="services-cta__actions">
          <NavLink to="/contact" className="services-cta__button">
            Nous contacter
          </NavLink>

          <ul className="services-cta__contact">
            {CONTACT_INFO.slice(0, 2).map((entry) => (
              <li key={entry.label}>
                {entry.href ? (
                  <a href={entry.href}>{entry.label}</a>
                ) : (
                  entry.label
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
