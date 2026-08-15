import type { CatalogueFormation } from "@/interfaces/formation.types";
import "./FormationCard.css";

interface FormationCardProps {
  formation: CatalogueFormation;
  onOpenDetail: (formation: CatalogueFormation) => void;
}

/** Carte de présentation d'une formation dans la grille de la page Formation. */
export function FormationCard({ formation, onOpenDetail }: FormationCardProps) {
  return (
    <article className="formation-card">
      <div className="formation-card__media">
        <img src={formation.image ?? ""} alt={formation.titre} loading="lazy" />
        {formation.niveau && <span className="formation-card__niveau">{formation.niveau}</span>}
      </div>

      <div className="formation-card__body">
        <span className="formation-card__categorie">{formation.categorie}</span>
        <h3 className="formation-card__title">{formation.titre}</h3>
        <p className="formation-card__description">{formation.description}</p>

        {formation.pointsForts && formation.pointsForts.length > 0 && (
          <ul className="formation-card__points">
            {formation.pointsForts.slice(0, 3).map((point) => (
              <li key={point}>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
        )}

        {(formation.duree || formation.formateur) && (
          <ul className="formation-card__meta">
            {formation.duree && (
              <li>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3.2 2" />
                </svg>
                {formation.duree}
              </li>
            )}
            {formation.formateur && (
              <li>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="8" r="3.2" />
                  <path d="M5 21c.8-4 3.1-6 7-6s6.2 2 7 6" />
                </svg>
                {formation.formateur}
              </li>
            )}
          </ul>
        )}

        <button
          type="button"
          className="formation-card__cta"
          onClick={() => onOpenDetail(formation)}
        >
          En savoir plus
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
