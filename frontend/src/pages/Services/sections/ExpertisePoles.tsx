import { useEffect, useState } from "react";
import type { ServiceItem, ServicePole } from "@/interfaces/service.types";
import { SERVICE_POLES } from "@/config/servicesData";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import "./ExpertisePoles.css";

type ServiceSlide = { service: ServiceItem; pole: ServicePole };

const CATEGORY_IMAGES: Record<string, string> = {
  "mode-casting": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
  "evenementiel-animation": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85",
  "creation-production": "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=85",
  formation: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85",
};

const SERVICE_SLIDES: ServiceSlide[] = SERVICE_POLES.flatMap((pole) =>
  pole.services.map((service) => ({ service, pole })),
);

export function ExpertisePoles() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  const showPreviousService = () => setActiveServiceIndex((current) => (current - 1 + SERVICE_SLIDES.length) % SERVICE_SLIDES.length);
  const showNextService = () => setActiveServiceIndex((current) => (current + 1) % SERVICE_SLIDES.length);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    const carousel = window.setInterval(showNextService, 6000);
    return () => window.clearInterval(carousel);
  }, []);

  const activeSlide = SERVICE_SLIDES[activeServiceIndex];
  const previousSlide = SERVICE_SLIDES[(activeServiceIndex - 1 + SERVICE_SLIDES.length) % SERVICE_SLIDES.length];
  const nextSlide = SERVICE_SLIDES[(activeServiceIndex + 1) % SERVICE_SLIDES.length];

  return (
    <section className="expertise" id="domaines">
      <div className="services-page__inner">
        <div
          ref={ref}
          className={`expertise__header ${isVisible ? "is-visible" : ""}`}
        >
          <span className="expertise__eyebrow">Nos domaines d&rsquo;expertise · {String(activeServiceIndex + 1).padStart(2, "0")} / {SERVICE_SLIDES.length}</span>
          <h2 className="expertise__title">{activeSlide.pole.title}</h2>
        </div>

        <div className="expertise__carousel" role="region" aria-label="Catégories de services">
          <button type="button" className="expertise__nav expertise__nav--previous" onClick={showPreviousService} aria-label="Service précédent">←</button>
          <ServicePreview slide={previousSlide} variant="previous" onSelect={setSelectedService} />
          <ServicePreview slide={activeSlide} variant="active" onSelect={setSelectedService} />
          <ServicePreview slide={nextSlide} variant="next" onSelect={setSelectedService} />
          <button type="button" className="expertise__nav expertise__nav--next" onClick={showNextService} aria-label="Service suivant">→</button>
        </div>
        <div className="expertise__pagination" aria-label="Choisir une catégorie">
          {SERVICE_SLIDES.map((slide, index) => <button key={slide.service.id} type="button" className={index === activeServiceIndex ? "is-active" : ""} onClick={() => setActiveServiceIndex(index)} aria-label={`Afficher ${slide.service.label}`} aria-current={index === activeServiceIndex} />)}
        </div>
      </div>

      {selectedService && (
        <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
      )}
    </section>
  );
}

function ServicePreview({ slide, variant, onSelect }: { slide: ServiceSlide; variant: "previous" | "active" | "next"; onSelect: (service: ServiceItem) => void }) {
  const image = slide.service.image ?? CATEGORY_IMAGES[slide.pole.id];
  return (
    <button type="button" className={`service-preview service-preview--${variant}`} onClick={() => onSelect(slide.service)}>
      <img src={image} alt="" />
      <span className="service-preview__shade" aria-hidden="true" />
      <span className="service-preview__content">
        <small>{slide.pole.title}</small>
        <strong>{slide.service.label}</strong>
        <span className="service-preview__more">Découvrir <b aria-hidden="true">→</b></span>
      </span>
    </button>
  );
}

function ServiceModal({ service, onClose }: { service: ServiceItem; onClose: () => void }) {
  const description = service.description ?? "Découvrez une prestation YMS pensée pour mettre votre projet en valeur, avec une équipe disponible à chaque étape.";
  const image = service.image ?? "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85";

  return (
    <div className="service-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="service-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
        <button type="button" className="service-modal__close" onClick={onClose} aria-label="Fermer la fenêtre">×</button>
        <img className="service-modal__image" src={image} alt={service.label} />
        <div className="service-modal__content">
          <span className="service-modal__eyebrow">Service YMS</span>
          <h3 id="service-modal-title">{service.label}</h3>
          <p>{description}</p>
          <div className="service-modal__details">
            <div><strong>01</strong><span>Profils sélectionnés selon votre besoin</span></div>
            <div><strong>02</strong><span>Accompagnement par notre équipe</span></div>
            <div><strong>03</strong><span>Prestation adaptée à votre projet</span></div>
          </div>
          <a className="service-modal__cta" href="/contact">Parler de votre projet <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </div>
  );
}
