import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "@/components/PageHero/PageHero";
import { Modal } from "@/components/Modal/Modal";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { useEventRegistration } from "@/context/EventRegistrationContext";
import {
  EVENT_CALENDAR,
  EVENT_CATEGORIES,
  EVENT_PHASES,
  MAIN_EVENT_INFO,
  type EventCategoryDetail,
} from "@/data/events.data";
import "@/components/EventCard/EventCard.css";
import "./Event.css";
import "./Event-harmonized.css";

type CategoryFilter = "all" | "prescolaire" | "secondaire-college" | "lycee";

const CATEGORY_TABS: Array<{ value: CategoryFilter; label: string }> = [
  { value: "all", label: "Toutes les catégories" },
  { value: "prescolaire", label: "Préscolaire (Mini Ambassadeur)" },
  { value: "secondaire-college", label: "Secondaire – Collège" },
  { value: "lycee", label: "Lycée" },
];

export function Event() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [activeDetail, setActiveDetail] = useState<EventCategoryDetail | null>(null);
  const { openModal } = useEventRegistration();

  const agenda = useRevealOnScroll<HTMLElement>();
  const rhythm = useRevealOnScroll<HTMLElement>();
  const community = useRevealOnScroll<HTMLElement>();
  const cta = useRevealOnScroll<HTMLElement>();

  const filteredCategories = useMemo(
    () =>
      selectedCategory === "all"
        ? EVENT_CATEGORIES
        : EVENT_CATEGORIES.filter((cat) => cat.id === selectedCategory),
    [selectedCategory]
  );

  return (
    <main className="event-page">
      <section className="event-page__hero">
        <PageHero
          eyebrow={`${MAIN_EVENT_INFO.edition} · ${MAIN_EVENT_INFO.lieu}`}
          title={
            <>
              Miss &amp; Mister{" "}
              <span className="page-hero__title-accent">Inter-Établissements</span>
            </>
          }
          description={`${MAIN_EVENT_INFO.soustitre} dédié aux enfants et aux jeunes des établissements scolaires de Fianarantsoa, de décembre 2026 à mars 2027.`}
        />
      </section>

      <section
        ref={agenda.ref}
        className={`event-agenda ${agenda.isVisible ? "is-visible" : ""}`}
      >
        <div className="event-shell">
          <div className="event-heading">
            <p>Présentation officielle · {MAIN_EVENT_INFO.edition}</p>
            <h2>
              Miss &amp; Mister Inter-Établissements
              <br />
              <em>Fianarantsoa 2027.</em>
            </h2>
          </div>

          {/* Présentation officielle du projet */}
          <div className="event-spotlight">
            <div className="event-spotlight__copy">
              <p className="event-spotlight__slogan">{MAIN_EVENT_INFO.slogan}</p>
              <p className="event-spotlight__lead">{MAIN_EVENT_INFO.presentation}</p>
              <p className="event-spotlight__desc">{MAIN_EVENT_INFO.descriptionDetaillee}</p>

              <ul className="event-spotlight__values">
                {MAIN_EVENT_INFO.valeurs.map((valeur) => (
                  <li key={valeur}>✦ {valeur}</li>
                ))}
              </ul>

              <div className="event-spotlight__actions">
                <button type="button" className="event-spotlight__cta" onClick={openModal}>
                  S&apos;inscrire à l&apos;événement <span>→</span>
                </button>
              </div>
            </div>

            <div className="event-spotlight__facts">
              {MAIN_EVENT_INFO.pointsCles.map((point) => (
                <div key={point.label} className="event-spotlight__fact">
                  <strong>{point.label}</strong>
                  <span>{point.detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Onglets des 3 catégories officielles */}
          <div className="event-page__tabs" role="tablist" aria-label="Catégories du concours">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={selectedCategory === tab.value}
                className={
                  selectedCategory === tab.value
                    ? "event-page__tab event-page__tab--active"
                    : "event-page__tab"
                }
                onClick={() => setSelectedCategory(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Cartes des 3 catégories */}
          <div className="event-page__grid event-categories-grid">
            {filteredCategories.map((category) => (
              <article key={category.id} className="event-card event-category-card">
                <div className="event-card__media">
                  <img src={category.image} alt={category.titre} loading="lazy" />
                  <span className="event-card__status">{category.badge}</span>
                </div>

                <div className="event-card__body">
                  <span className="event-card__categorie">{category.titresDecernes}</span>
                  <h3 className="event-card__title">{category.titre}</h3>
                  <p className="event-card__description">{category.resume}</p>

                  <ul className="event-category-card__highlights">
                    {category.epreuves.slice(0, 2).map((item) => (
                      <li key={item}>✦ {item}</li>
                    ))}
                  </ul>

                  <div className="event-category-card__actions">
                    <button
                      type="button"
                      className="event-card__cta"
                      onClick={() => setActiveDetail(category)}
                    >
                      Voir les détails <span aria-hidden="true">→</span>
                    </button>
                    <button
                      type="button"
                      className="event-category-card__register"
                      onClick={openModal}
                    >
                      S&apos;inscrire
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Phases & Calendrier prévisionnel officiel */}
      <section
        ref={rhythm.ref}
        className={`event-rhythm ${rhythm.isVisible ? "is-visible" : ""}`}
      >
        <div className="event-shell">
          <p className="event-kicker">Programme &amp; Calendrier prévisionnel</p>
          <h2>
            Les 4 phases du
            <br />
            <em>parcours 2026–2027.</em>
          </h2>

          <div className="event-rhythm__cards event-phases-grid">
            {EVENT_PHASES.map((phase) => (
              <article key={phase.numero}>
                <span>{phase.numero}</span>
                <small className="event-phase__period">{phase.periode}</small>
                <h3>{phase.titre}</h3>
                <p>{phase.description}</p>
                {phase.evenementPhare && (
                  <div className="event-phase__milestone">{phase.evenementPhare}</div>
                )}
              </article>
            ))}
          </div>

          <div className="event-calendar-box">
            <div className="event-calendar-box__header">
              <h3>Calendrier prévisionnel officiel</h3>
              <p>
                Les dates et lieux précis sont communiqués officiellement par YMS et confirmés
                auprès des établissements partenaires.
              </p>
            </div>
            <div className="event-calendar-grid">
              {EVENT_CALENDAR.map((item) => (
                <div
                  key={`${item.periode}-${item.activite}`}
                  className={`event-calendar-item ${
                    item.highlight ? "event-calendar-item--highlight" : ""
                  }`}
                >
                  <strong>{item.periode}</strong>
                  <span>{item.activite}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Protection des Mineurs & Message aux Parents */}
      <section
        ref={community.ref}
        className={`event-community ${community.isVisible ? "is-visible" : ""}`}
      >
        <div className="event-shell event-community__layout">
          <div className="event-community__content">
            <p className="event-kicker">Parents, Établissements &amp; Encadrement</p>
            <h2>
              Sécurité, respect &amp;
              <br />
              <em>épanouissement.</em>
            </h2>
            <p>
              Miss &amp; Mister Inter-Établissements Fianarantsoa 2027 est avant tout une
              expérience éducative et humaine. La sécurité et le bien-être des participants mineurs
              constituent une priorité absolue : autorisation parentale écrite obligatoire,
              activités, horaires et prises de vue adaptés à l&apos;âge des enfants, sous
              l&apos;encadrement dédié de Youth Malagasy Service.
            </p>
            <span>YMS · Commission de protection et d&apos;encadrement des mineurs</span>
          </div>
          <div
            className="event-community__image"
            role="img"
            aria-label="Jeunes lors d'un événement YMS à Fianarantsoa"
          />
        </div>
      </section>

      <section ref={cta.ref} className={`event-cta ${cta.isVisible ? "is-visible" : ""}`}>
        <div className="event-shell">
          <div>
            <p className="event-kicker">« Votre satisfaction est notre seule priorité. »</p>
            <h2>
              Rejoignez l&apos;édition
              <br />
              <em>Fianarantsoa 2027.</em>
            </h2>
          </div>
          <div className="event-cta__buttons">
            <button type="button" className="event-cta__register-btn" onClick={openModal}>
              Inscription à l&apos;Événement <span>→</span>
            </button>
            <Link to="/contact">
              Contacter YMS <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <Modal
        isOpen={activeDetail !== null}
        onClose={() => setActiveDetail(null)}
        titleId="event-modal-title"
      >
        {activeDetail && (
          <div className="event-modal">
            <img
              src={activeDetail.image}
              alt={activeDetail.titre}
              className="event-modal__image"
            />
            <div className="event-modal__body">
              <span className="event-modal__categorie">{activeDetail.badge}</span>
              <h2 id="event-modal-title" className="event-modal__title">
                {activeDetail.titre}
              </h2>
              <p className="event-modal__description">{activeDetail.descriptionComplete}</p>

              <dl className="event-modal__facts">
                <div>
                  <dt>Titres décernés</dt>
                  <dd>{activeDetail.titresDecernes}</dd>
                </div>
                <div>
                  <dt>Public concerné</dt>
                  <dd>{activeDetail.publicCible}</dd>
                </div>
                <div>
                  <dt>Organisation</dt>
                  <dd>{MAIN_EVENT_INFO.organisateur}</dd>
                </div>
              </dl>

              <div className="event-modal__lists">
                <div>
                  <h4>Participation &amp; conditions</h4>
                  <ul>
                    {activeDetail.criteres.map((critere) => (
                      <li key={critere}>✓ {critere}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Épreuves &amp; moments clés</h4>
                  <ul>
                    {activeDetail.epreuves.map((epreuve) => (
                      <li key={epreuve}>✦ {epreuve}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                className="event-modal__cta"
                onClick={() => {
                  setActiveDetail(null);
                  openModal();
                }}
              >
                S&apos;inscrire dans cette catégorie
              </button>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
