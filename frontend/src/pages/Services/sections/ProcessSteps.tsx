import type { CSSProperties } from "react";
import type { ProcessStep } from "@/interfaces/services.types";
import { PROCESS_STEPS } from "@/config/servicesData";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import "./ProcessSteps.css";

export function ProcessSteps() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);

  return (
    <section className="process">
      <div className="services-page__inner">
        <div
          ref={ref}
          className={`process__header ${isVisible ? "is-visible" : ""}`}
        >
          <span className="process__eyebrow">Notre méthode</span>
          <h2 className="process__title">Comment ça se passe</h2>
        </div>

        <ol
          className={`process__timeline ${isVisible ? "is-visible" : ""}`}
        >
          {PROCESS_STEPS.map((step, index) => (
            <ProcessStepItem key={step.id} step={step} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProcessStepItem({ step, index }: { step: ProcessStep; index: number }) {
  return (
    <li
      className="process-step"
      style={{ "--reveal-delay": `${index * 0.15}s` } as CSSProperties}
    >
      <span className="process-step__number">{step.number}</span>
      <h3 className="process-step__title">{step.title}</h3>
      <p className="process-step__description">{step.description}</p>
    </li>
  );
}
