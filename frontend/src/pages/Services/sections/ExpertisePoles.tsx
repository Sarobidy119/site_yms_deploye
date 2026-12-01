import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Service } from "@/interfaces/service.types";
import { STATIC_SERVICES } from "@/data/services.data";
import serviceTournage from "@/assets/service-tournage.webp";
import "./ExpertisePoles.css";

const DEFAULT_IMAGE = serviceTournage;
const DEFAULT_DETAILS = [
  "Profils sélectionnés selon votre besoin",
  "Accompagnement par notre équipe",
  "Prestation adaptée à votre projet",
];

function getImageUrl(image: string | null): string {
  return image || DEFAULT_IMAGE;
}

export function ExpertisePoles() {
  const services = STATIC_SERVICES;
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  const showPreviousService = () =>
    setActiveServiceIndex((current) => (current - 1 + services.length) % services.length);
  const showNextService = () =>
    setActiveServiceIndex((current) => (current + 1) % services.length);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    if (services.length < 2) return;
    const carousel = window.setInterval(showNextService, 6000);
    return () => window.clearInterval(carousel);
  }, [services.length]);

  if (services.length === 0) return null;

  const activeSlide = services[activeServiceIndex];
  const previousSlide = services[(activeServiceIndex - 1 + services.length) % services.length];
  const nextSlide = services[(activeServiceIndex + 1) % services.length];

  return (
    <section className="expertise" id="domaines">
      <div className="services-page__inner">
        <div className="expertise__header is-visible">
          <span className="expertise__eyebrow">
            Nos domaines d&rsquo;expertise · {String(activeServiceIndex + 1).padStart(2, "0")} /{" "}
            {services.length}
          </span>
          <h2 className="expertise__title">{activeSlide.titre}</h2>
        </div>

        <div className="expertise__carousel" role="region" aria-label="Catégories de services">
          <button
            type="button"
            className="expertise__nav expertise__nav--previous"
            onClick={showPreviousService}
            aria-label="Service précédent"
          >
            ←
          </button>
          <ServicePreview service={previousSlide} variant="previous" onSelect={setSelectedService} />
          <ServicePreview service={activeSlide} variant="active" onSelect={setSelectedService} />
          <ServicePreview service={nextSlide} variant="next" onSelect={setSelectedService} />
          <button
            type="button"
            className="expertise__nav expertise__nav--next"
            onClick={showNextService}
            aria-label="Service suivant"
          >
            →
          </button>
        </div>
        <div className="expertise__pagination" aria-label="Choisir une catégorie">
          {services.map((service, index) => (
            <button
              key={service.id}
              type="button"
              className={index === activeServiceIndex ? "is-active" : ""}
              onClick={() => setActiveServiceIndex(index)}
              aria-label={`Afficher ${service.type}`}
              aria-current={index === activeServiceIndex}
            />
          ))}
        </div>
      </div>

      {selectedService && (
        <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
      )}
    </section>
  );
}

function ServicePreview({
  service,
  variant,
  onSelect,
}: {
  service: Service;
  variant: "previous" | "active" | "next";
  onSelect: (service: Service) => void;
}) {
  return (
    <button
      type="button"
      className={`service-preview service-preview--${variant}`}
      onClick={() => onSelect(service)}
    >
      <img src={getImageUrl(service.image)} alt="" />
      <span className="service-preview__shade" aria-hidden="true" />
      <span className="service-preview__content">
        <small>{service.titre}</small>
        <strong>{service.type}</strong>
        <span className="service-preview__more">
          Découvrir <b aria-hidden="true">→</b>
        </span>
      </span>
    </button>
  );
}

function ServiceModal({ service, onClose }: { service: Service; onClose: () => void }) {
  const details = [service.description1, service.description2, service.description3].map(
    (detail, index) => detail || DEFAULT_DETAILS[index]
  );

  return (
    <div
      className="service-modal"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="service-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
      >
        <button
          type="button"
          className="service-modal__close"
          onClick={onClose}
          aria-label="Fermer la fenêtre"
        >
          ×
        </button>
        <img className="service-modal__image" src={getImageUrl(service.image)} alt={service.type} />
        <div className="service-modal__content">
          <span className="service-modal__eyebrow">Service YMS</span>
          <h3 id="service-modal-title">{service.type}</h3>
          <p>{service.description}</p>
          <div className="service-modal__details">
            {details.map((detail, index) => (
              <div key={index}>
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <span>{detail}</span>
              </div>
            ))}
          </div>
          <Link className="service-modal__cta" to="/contact" onClick={onClose}>
            Parler de votre projet <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
