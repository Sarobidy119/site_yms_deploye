import { useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero/PageHero";
import { FilterBar } from "@/components/FilterBar/FilterBar";
import { EventCard } from "@/components/EventCard/EventCard";
import { Modal } from "@/components/Modal/Modal";
import { getEvents } from "@/data/events.data";
import type { EventItem, StatutEvenement } from "@/interfaces/event.types";
import { formatDateLong, isUpcoming } from "@/utils/date";
import "./Event.css";

const ALL_CATEGORIES = "toutes";

/**
 * Page publique « Événements ».
 * Deux onglets (à venir / passés), recherche texte, filtre par
 * catégorie, puis grille de cartes triée chronologiquement. Un clic
 * sur « Voir les détails » ouvre la fiche complète en modale, avec
 * lien d'inscription et éventuel replay vidéo.
 */
export function Event() {
  const events = useMemo(() => getEvents(), []);

  const [statut, setStatut] = useState<StatutEvenement>("a-venir");
  const [search, setSearch] = useState("");
  const [categorie, setCategorie] = useState(ALL_CATEGORIES);
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(events.map((event) => event.categorie ?? ""))).filter(Boolean);
    return unique.sort((a, b) => a.localeCompare(b));
  }, [events]);

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return events
      .filter((event) => (statut === "a-venir" ? isUpcoming(event.date) : !isUpcoming(event.date)))
      .filter((event) => {
        const matchesQuery =
          query.length === 0 ||
          (event.nom ?? event.titre ?? "").toLowerCase().includes(query) ||
          (event.lieu ?? "").toLowerCase().includes(query);
        const matchesCategorie = categorie === ALL_CATEGORIES || event.categorie === categorie;
        return matchesQuery && matchesCategorie;
      })
      .sort((a, b) =>
        statut === "a-venir" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)
      );
  }, [events, statut, search, categorie]);

  return (
    <main className="page event-page">
      <PageHero
        eyebrow="Événements YMS"
        title="Des rendez-vous qui font grandir la jeunesse"
        description="Forums, hackathons, journées portes ouvertes… Retrouvez ici tous les événements organisés par Youth Malagasy Service, à venir ou passés."
      />

      <div className="event-page__content">
        <div className="event-page__tabs" role="tablist" aria-label="Filtrer par statut">
          <button
            type="button"
            role="tab"
            aria-selected={statut === "a-venir"}
            className={`event-page__tab ${statut === "a-venir" ? "event-page__tab--active" : ""}`}
            onClick={() => setStatut("a-venir")}
          >
            À venir
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={statut === "passe"}
            className={`event-page__tab ${statut === "passe" ? "event-page__tab--active" : ""}`}
            onClick={() => setStatut("passe")}
          >
            Passés
          </button>
        </div>

        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Rechercher un événement ou un lieu…"
          resultCount={filteredEvents.length}
          resultLabel={filteredEvents.length > 1 ? "événements trouvés" : "événement trouvé"}
          selects={[
            {
              id: "categorie",
              label: "Catégorie",
              value: categorie,
              onChange: setCategorie,
              options: [
                { value: ALL_CATEGORIES, label: "Toutes" },
                ...categories.map((item) => ({ value: item, label: item })),
              ],
            },
          ]}
        />

        {filteredEvents.length > 0 ? (
          <div className="event-page__grid">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isPast={statut === "passe"}
                onOpenDetail={setActiveEvent}
              />
            ))}
          </div>
        ) : (
          <p className="event-page__empty">
            {statut === "a-venir"
              ? "Aucun événement à venir ne correspond à cette recherche."
              : "Aucun événement passé ne correspond à cette recherche."}
          </p>
        )}
      </div>

      <Modal
        isOpen={activeEvent !== null}
        onClose={() => setActiveEvent(null)}
        titleId="event-modal-title"
      >
        {activeEvent && (
          <div className="event-modal">
            <img src={activeEvent.image ?? ""} alt={activeEvent.nom ?? activeEvent.titre ?? ""} className="event-modal__image" />
            <div className="event-modal__body">
              <span className="event-modal__categorie">{activeEvent.categorie}</span>
              <h2 id="event-modal-title" className="event-modal__title">
                {activeEvent.nom ?? activeEvent.titre}
              </h2>
              <p className="event-modal__description">{activeEvent.description}</p>

              <dl className="event-modal__facts">
                <div>
                  <dt>Date</dt>
                  <dd>{formatDateLong(activeEvent.date)}</dd>
                </div>
                <div>
                  <dt>Heure</dt>
                  <dd>{activeEvent.heure}</dd>
                </div>
                <div>
                  <dt>Lieu</dt>
                  <dd>{activeEvent.lieu}</dd>
                </div>
              </dl>

              <div className="event-modal__actions">
                {activeEvent.lienInscription && isUpcoming(activeEvent.date) && (
                  <a
                    href={activeEvent.lienInscription}
                    target="_blank"
                    rel="noreferrer"
                    className="event-modal__cta"
                  >
                    S'inscrire à l'événement
                  </a>
                )}
                {activeEvent.video && (
                  <a
                    href={activeEvent.video}
                    target="_blank"
                    rel="noreferrer"
                    className="event-modal__video-link"
                  >
                    ▶ Voir la vidéo
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
