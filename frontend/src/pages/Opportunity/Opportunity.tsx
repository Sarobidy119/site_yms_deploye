import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { STATIC_OPPORTUNITIES } from "@/data/opportunities.data";
import partenaireHero from "@/assets/partenaire-hero.png";
import {
  OPPORTUNITY_TYPES,
  type Opportunity,
  type OpportunityType,
} from "@/interfaces/opportunity.types";
import "./Opportunity.css";
import "./Opportunity-harmonized.css";

const FILTERS: Array<{ value: "ALL" | OpportunityType; label: string }> = [
  { value: "ALL", label: "Tous" },
  { value: "CONCOURS", label: "Casting" },
  { value: "STAGE", label: "Stage" },
  { value: "PROGRAMME", label: "Formation" },
  { value: "VOLONTARIAT", label: "Bénévolat" },
  { value: "PARTENARIAT", label: "Partenariat" },
];

const typeLabel = (type: OpportunityType) =>
  OPPORTUNITY_TYPES.find((item) => item.value === type)?.label ?? type;
const formatDate = (date: string | null) =>
  date
    ? new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(date))
    : "Date à confirmer";

export function Opportunity() {
  const [activeFilter, setActiveFilter] = useState<"ALL" | OpportunityType>("ALL");
  const [expanded, setExpanded] = useState(false);
  const hero = useRevealOnScroll<HTMLElement>(0.05);
  const offers = useRevealOnScroll<HTMLElement>();
  const steps = useRevealOnScroll<HTMLElement>();
  const support = useRevealOnScroll<HTMLElement>();
  const cta = useRevealOnScroll<HTMLElement>();

  const filtered = useMemo(
    () =>
      activeFilter === "ALL"
        ? STATIC_OPPORTUNITIES
        : STATIC_OPPORTUNITIES.filter((item) => item.type === activeFilter),
    [activeFilter]
  );
  const visibleItems = expanded ? filtered : filtered.slice(0, 3);
  const hasMoreItems = filtered.length > 3;

  useEffect(() => {
    setExpanded(false);
  }, [activeFilter]);

  return (
    <main className="opportunity-page">
      <section ref={hero.ref} className={`opportunity-hero ${hero.isVisible ? "is-visible" : ""}`}>
        <div className="opportunity-hero__inner">
          <p className="opportunity-kicker">YMS · Espaces d’avenir</p>
          <h1>
            Vos opportunités
            <br />
            <em>commencent ici.</em>
          </h1>
          <p className="opportunity-hero__copy">
            Castings, stages, formations, bénévolat et partenariats : trouvez le projet qui vous
            ressemble et faites le premier pas.
          </p>
          <a className="opportunity-button" href="#offres">
            Découvrir les opportunités <span>↓</span>
          </a>
        </div>
        <aside className="opportunity-hero__side-content" aria-label="Types d'opportunités YMS">
          <div className="opportunity-side-card">
            <span>✦</span>
            <p>
              Des projets
              <br />
              <strong>qui vous révèlent</strong>
            </p>
          </div>
          <div className="opportunity-side-card opportunity-side-card--number">
            <strong>05</strong>
            <span>formats d’opportunités</span>
          </div>
          <div className="opportunity-side-card">
            <strong>YMS</strong>
            <p>
              Une communauté
              <br />
              en mouvement
            </p>
          </div>
        </aside>
        <div className="opportunity-hero__orb opportunity-hero__orb--one" aria-hidden="true" />
        <div className="opportunity-hero__orb opportunity-hero__orb--two" aria-hidden="true" />
      </section>

      <section
        ref={offers.ref}
        id="offres"
        className={`opportunity-offers ${offers.isVisible ? "is-visible" : ""}`}
      >
        <div className="opportunity-section__inner">
          <div className="opportunity-heading">
            <p className="opportunity-kicker">Offres actives</p>
            <h2>
              Quel sera votre <em>prochain projet ?</em>
            </h2>
          </div>
          <div className="opportunity-filters" role="tablist" aria-label="Filtrer les opportunités">
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.value}
                className={activeFilter === filter.value ? "is-active" : ""}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          {filtered.length === 0 ? (
            <p className="opportunity-state">Aucune offre ne correspond à ce filtre pour le moment.</p>
          ) : (
            <div className="opportunity-list">
              {visibleItems.map((item, index) => (
                <OpportunityRow key={item.id} opportunity={item} index={index} />
              ))}
            </div>
          )}
          {hasMoreItems && (
            <button
              type="button"
              className={`opportunity-show-more ${expanded ? "is-expanded" : ""}`}
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? "Afficher moins" : "Afficher toutes"}
            </button>
          )}
        </div>
      </section>

      <section ref={steps.ref} className={`opportunity-process ${steps.isVisible ? "is-visible" : ""}`}>
        <div className="opportunity-section__inner">
          <div className="opportunity-heading opportunity-heading--process">
            <p className="opportunity-kicker">Un parcours simple</p>
            <h2>
              Comment <em>postuler ?</em>
            </h2>
            <p>Quelques étapes simples suffisent pour faire connaître votre profil.</p>
          </div>
          <ol className="opportunity-steps">
            {[
              ["01", "Repérez l’offre", "Explorez les offres et choisissez celle qui correspond à votre envie.", "⌕"],
              ["02", "Envoyez votre dossier", "Transmettez votre CV, portfolio ou candidature selon les indications.", "↥"],
              ["03", "Échangeons ensemble", "Un entretien ou un casting permet de faire connaissance.", "○"],
              ["04", "Recevez votre réponse", "Nous revenons vers vous dès que la sélection est finalisée.", "✓"],
            ].map(([number, title, text, symbol]) => (
              <li key={number}>
                <span className="opportunity-step__number">{number}</span>
                <span className="opportunity-step__icon">{symbol}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section ref={support.ref} className={`opportunity-support ${support.isVisible ? "is-visible" : ""}`}>
        <div className="opportunity-section__inner opportunity-support__layout">
          <div className="opportunity-support__intro">
            <p className="opportunity-kicker">Bien plus qu’une candidature</p>
            <h2>
              Avancez avec <em>confiance.</em>
            </h2>
            <p>
              Une opportunité ne se résume pas à envoyer un dossier. C’est le début d’un échange,
              d’une découverte et, parfois, d’un projet qui change tout.
            </p>
            <div className="opportunity-support__figures">
              <span>
                <strong>05</strong> formats d’opportunités
              </span>
              <span>
                <strong>01</strong> communauté engagée
              </span>
            </div>
          </div>
          <div className="opportunity-support__media">
            <img
              src={partenaireHero}
              alt="Jeune talent Youth Malagasy Service"
            />
            <div className="opportunity-support__media-badge">
              <strong>YMS</strong>
              <span>Ton prochain pas</span>
            </div>
          </div>
          <div className="opportunity-support__cards">
            <article>
              <span className="opportunity-support__card-number">01</span>
              <span className="opportunity-support__card-icon">⌁</span>
              <div>
                <h3>Un choix éclairé</h3>
                <p>
                  Des offres lisibles, des repères concrets et le temps de choisir le projet qui vous
                  correspond vraiment.
                </p>
                <small>Explorer · Comparer · Choisir</small>
              </div>
            </article>
            <article>
              <span className="opportunity-support__card-number">02</span>
              <span className="opportunity-support__card-icon">✦</span>
              <div>
                <h3>Une vraie rencontre</h3>
                <p>
                  Votre parcours, votre créativité et votre énergie sont au cœur de chaque échange avec
                  les porteurs de projet.
                </p>
                <small>Se présenter · Échanger · Grandir</small>
              </div>
            </article>
            <article>
              <span className="opportunity-support__card-number">03</span>
              <span className="opportunity-support__card-icon">↗</span>
              <div>
                <h3>Un réseau vivant</h3>
                <p>
                  YMS rapproche les jeunes talents, les organisations et les idées qui donnent envie
                  d’avancer ensemble.
                </p>
                <small>Se relier · Participer · Créer</small>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section ref={cta.ref} className={`opportunity-cta ${cta.isVisible ? "is-visible" : ""}`}>
        <div className="opportunity-section__inner">
          <div className="opportunity-cta__panel">
            <div>
              <p className="opportunity-kicker">Votre place est peut-être déjà là</p>
              <h2>
                Pas d’offre qui vous <em>correspond ?</em>
              </h2>
              <p>
                Envoyez-nous une candidature spontanée. Nous aimons découvrir les personnes prêtes à
                s’engager dans de beaux projets.
              </p>
            </div>
            <Link className="opportunity-button" to="/contact">
              Envoyer ma candidature <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function OpportunityRow({ opportunity, index }: { opportunity: Opportunity; index: number }) {
  const href = opportunity.lienCandidature || "/contact";
  const external = Boolean(opportunity.lienCandidature?.startsWith("http"));
  const imageSrc = opportunity.image || null;
  const content = (
    <>
      Postuler <span>↗</span>
    </>
  );
  return (
    <article className="opportunity-row" style={{ "--delay": `${index * 90}ms` } as CSSProperties}>
      <div className="opportunity-row__number">{String(index + 1).padStart(2, "0")}</div>
      {imageSrc ? (
        <img className="opportunity-row__image" src={imageSrc} alt="" />
      ) : (
        <div className="opportunity-row__visual">
          <span>{typeLabel(opportunity.type).slice(0, 1)}</span>
        </div>
      )}
      <div className="opportunity-row__body">
        <span className="opportunity-row__type">{typeLabel(opportunity.type)}</span>
        <h3>{opportunity.titre}</h3>
        <p>{opportunity.description}</p>
        <div className="opportunity-row__meta">
          <span>⌖ {opportunity.lieu || "Lieu à définir"}</span>
          <span>◷ Jusqu’au {formatDate(opportunity.dateLimite)}</span>
        </div>
      </div>
      {external ? (
        <a
          className="opportunity-row__link"
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Postuler : ${opportunity.titre}`}
        >
          {content}
        </a>
      ) : (
        <Link className="opportunity-row__link" to={href} aria-label={`Postuler : ${opportunity.titre}`}>
          {content}
        </Link>
      )}
    </article>
  );
}
