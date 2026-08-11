import type { CSSProperties } from "react";
import type { ServicePole } from "@/interfaces/services.types";
import { SERVICE_POLES } from "@/config/servicesData";
import { PoleIcon } from "@/components/icons/PoleIcon";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import "./ExpertisePoles.css";

export function ExpertisePoles() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);

  return (
    <section className="expertise" id="domaines">
      <div className="services-page__inner">
        <div
          ref={ref}
          className={`expertise__header ${isVisible ? "is-visible" : ""}`}
        >
          <span className="expertise__eyebrow">Nos domaines d&rsquo;expertise</span>
          <h2 className="expertise__title">14 savoir-faire, une seule équipe</h2>
        </div>

        <div className="expertise__grid">
          {SERVICE_POLES.map((pole, index) => (
            <PoleCard key={pole.id} pole={pole} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PoleCard({ pole, index }: { pole: ServicePole; index: number }) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      className={`pole-card ${isVisible ? "is-visible" : ""}`}
      style={{ "--reveal-delay": `${index * 0.12}s` } as CSSProperties}
    >
      <div className="pole-card__icon">
        <PoleIcon icon={pole.icon} />
      </div>

      <h3 className="pole-card__title">{pole.title}</h3>
      <p className="pole-card__description">{pole.description}</p>

      <ul className="pole-card__list">
        {pole.services.map((service) => (
          <li key={service.id} className="pole-card__chip">
            {service.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
