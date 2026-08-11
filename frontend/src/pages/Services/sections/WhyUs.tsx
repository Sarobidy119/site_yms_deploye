import type { CSSProperties } from "react";
import type { ValueItem } from "@/interfaces/service.types";
import { WHY_US } from "@/config/servicesData";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import "./WhyUs.css";

export function WhyUs() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);

  return (
    <section className="why-us">
      <div className="services-page__inner">
        <div
          ref={ref}
          className={`why-us__header ${isVisible ? "is-visible" : ""}`}
        >
          <span className="why-us__eyebrow">Notre engagement</span>
          <h2 className="why-us__title">Pourquoi choisir YMS&nbsp;?</h2>
        </div>

        <div className="why-us__grid">
          {WHY_US.map((item, index) => (
            <WhyUsCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsCard({ item, index }: { item: ValueItem; index: number }) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      className={`why-us-card ${isVisible ? "is-visible" : ""}`}
      style={{ "--reveal-delay": `${index * 0.12}s` } as CSSProperties}
    >
      <span className="why-us-card__index">{String(index + 1).padStart(2, "0")}</span>
      <span className="why-us-card__icon" aria-hidden="true">{item.icon}</span>
      <h3 className="why-us-card__title">{item.title}</h3>
      <p className="why-us-card__description">{item.description}</p>
    </div>
  );
}
