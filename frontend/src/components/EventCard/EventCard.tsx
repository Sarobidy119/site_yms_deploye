import type { PublicEventItem } from "@/interfaces/event.types";
import { formatDateBadge } from "@/utils/date";
import "./EventCard.css";

interface EventCardProps {
  event: PublicEventItem;
  isPast: boolean;
  onOpenDetail: (event: PublicEventItem) => void;
}

/** Carte de présentation d'un événement dans la grille de la page Événement. */
export function EventCard({ event, isPast, onOpenDetail }: EventCardProps) {
  const badge = formatDateBadge(event.date);

  return (
    <article className={`event-card ${isPast ? "event-card--past" : ""}`}>
      <div className="event-card__media">
        <img src={event.image ?? ""} alt={event.nom ?? event.titre ?? ""} loading="lazy" />
        <div className="event-card__date-badge">
          <span className="event-card__date-day">{badge.day}</span>
          <span className="event-card__date-month">{badge.month}</span>
        </div>
        {isPast && <span className="event-card__status">Terminé</span>}
      </div>

      <div className="event-card__body">
        <span className="event-card__categorie">{event.categorie}</span>
        <h3 className="event-card__title">{event.nom ?? event.titre}</h3>
        <p className="event-card__description">{event.description}</p>

        <ul className="event-card__meta">
          <li>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3.2 2" />
            </svg>
            {event.heure}
          </li>
          <li>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
              <circle cx="12" cy="10" r="2.3" />
            </svg>
            {event.lieu}
          </li>
        </ul>

        <button
          type="button"
          className="event-card__cta"
          onClick={() => onOpenDetail(event)}
        >
          Voir les détails
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
