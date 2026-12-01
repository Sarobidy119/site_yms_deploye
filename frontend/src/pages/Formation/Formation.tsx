import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FilterBar } from "@/components/FilterBar/FilterBar";
import { FormationCard } from "@/components/FormationCard/FormationCard";
import { Modal } from "@/components/Modal/Modal";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { getFormations } from "@/data/formations.data";
import type { CatalogueFormation } from "@/interfaces/formation.types";
import "./Formation.css";
import "./Formation-harmonized.css";

export function Formation() {
  const formations = useMemo(() => getFormations(), []);
  const [search, setSearch] = useState("");
  const [categorie, setCategorie] = useState("toutes");
  const [activeFormation, setActiveFormation] = useState<CatalogueFormation | null>(null);
  const catalogue = useRevealOnScroll<HTMLElement>();
  const method = useRevealOnScroll<HTMLElement>();
  const promise = useRevealOnScroll<HTMLElement>();
  const cta = useRevealOnScroll<HTMLElement>();

  const categories = useMemo(
    () => Array.from(new Set(formations.map((item) => item.categorie))).sort(),
    [formations]
  );
  const filtered = useMemo(
    () =>
      formations.filter(
        (item) =>
          (categorie === "toutes" || item.categorie === categorie) &&
          (!search.trim() ||
            `${item.titre} ${item.formateur || ""}`
              .toLowerCase()
              .includes(search.trim().toLowerCase()))
      ),
    [formations, categorie, search]
  );

  return (
    <main className="formation-page">
      <section className="formation-page__hero">
        <div className="formation-hero__content">
          <p className="formation-hero__eyebrow">Formations YMS</p>
          <h1>
            Des compétences
            <br />
            concrètes <em>pour avancer.</em>
          </h1>
          <p>
            Numérique, entrepreneuriat, communication : nos formations sont pensées avec des
            professionnels pour donner à chaque jeune des outils utilisables dès le lendemain.
          </p>
          <a href="#catalogue">
            Explorer le catalogue <span>↓</span>
          </a>
        </div>
        <div className="formation-hero__composition" aria-hidden="true">
          <div className="formation-hero__portrait" />
          <div className="formation-hero__note">
            <strong>Apprendre</strong>
            <span>pour faire</span>
          </div>
          <div className="formation-hero__number">01</div>
        </div>
      </section>

      <section
        id="catalogue"
        ref={catalogue.ref}
        className={`formation-catalogue ${catalogue.isVisible ? "is-visible" : ""}`}
      >
        <div className="formation-shell">
          <div className="formation-heading">
            <p>Le catalogue YMS</p>
            <h2>
              Apprendre, pratiquer,
              <br />
              <em>se révéler.</em>
            </h2>
            <span>Chaque parcours est conçu pour transformer une envie en compétence concrète.</span>
          </div>
          <FilterBar
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Rechercher une formation ou un formateur…"
            resultCount={filtered.length}
            resultLabel={filtered.length > 1 ? "formations trouvées" : "formation trouvée"}
            selects={[
              {
                id: "categorie",
                label: "Catégorie",
                value: categorie,
                onChange: setCategorie,
                options: [
                  { value: "toutes", label: "Toutes" },
                  ...categories.map((item) => ({ value: item, label: item })),
                ],
              },
            ]}
          />
          {filtered.length ? (
            <div className="formation-page__grid">
              {filtered.map((formation) => (
                <FormationCard
                  key={formation.id}
                  formation={formation}
                  onOpenDetail={setActiveFormation}
                />
              ))}
            </div>
          ) : (
            <p className="formation-state">
              Aucune formation ne correspond à cette recherche pour le moment.
            </p>
          )}
        </div>
      </section>

      <section
        ref={method.ref}
        className={`formation-method ${method.isVisible ? "is-visible" : ""}`}
      >
        <div className="formation-shell formation-method__layout">
          <div>
            <p className="formation-kicker">Une pédagogie vivante</p>
            <h2>
              Bien plus qu’un
              <br />
              <em>cours.</em>
            </h2>
            <p className="formation-copy">
              Vous progressez à votre rythme, au contact de professionnels et d’une communauté qui
              partage la même énergie.
            </p>
          </div>
          <div className="formation-method__steps">
            {[
              ["01", "Comprendre", "Des bases solides pour démarrer avec confiance."],
              ["02", "Expérimenter", "Des ateliers pour mettre vos idées en action."],
              ["03", "Valoriser", "Des acquis concrets à emporter dans vos projets."],
            ].map(([n, title, text]) => (
              <article key={n}>
                <span>{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={promise.ref}
        className={`formation-promise ${promise.isVisible ? "is-visible" : ""}`}
      >
        <div className="formation-shell formation-promise__layout">
          <div className="formation-promise__image" aria-label="Jeunes en atelier" role="img" />
          <div className="formation-promise__content">
            <p className="formation-kicker">L’expérience YMS</p>
            <h2>
              Un espace pour
              <br />
              <em>oser grandir.</em>
            </h2>
            <p>
              Nos formations rapprochent les talents, les métiers et les opportunités. Vous ne venez
              pas seulement apprendre : vous venez construire la suite.
            </p>
            <div>
              <strong>01</strong>
              <span>
                communauté
                <br />
                qui avance ensemble
              </span>
            </div>
          </div>
        </div>
      </section>

      <section ref={cta.ref} className={`formation-cta ${cta.isVisible ? "is-visible" : ""}`}>
        <div className="formation-shell">
          <div>
            <p className="formation-kicker">Votre prochain pas</p>
            <h2>
              Une question sur une
              <br />
              <em>formation ?</em>
            </h2>
          </div>
          <Link to="/contact">
            Parler à notre équipe <span>→</span>
          </Link>
        </div>
      </section>

      <Modal
        isOpen={activeFormation !== null}
        onClose={() => setActiveFormation(null)}
        titleId="formation-modal-title"
      >
        {activeFormation && (
          <div className="formation-modal">
            <img
              src={activeFormation.image}
              alt={activeFormation.titre}
              className="formation-modal__image"
            />
            <div className="formation-modal__body">
              <span className="formation-modal__categorie">{activeFormation.categorie}</span>
              <h2 id="formation-modal-title" className="formation-modal__title">
                {activeFormation.titre}
              </h2>
              <p className="formation-modal__description">{activeFormation.description}</p>
              <dl className="formation-modal__facts">
                {activeFormation.formateur && (
                  <div>
                    <dt>Formateur</dt>
                    <dd>{activeFormation.formateur}</dd>
                  </div>
                )}
                {activeFormation.duree && (
                  <div>
                    <dt>Durée</dt>
                    <dd>{activeFormation.duree}</dd>
                  </div>
                )}
                {activeFormation.prochaineSession && (
                  <div>
                    <dt>Prochaine session</dt>
                    <dd>{activeFormation.prochaineSession}</dd>
                  </div>
                )}
              </dl>
              <Link to="/contact" className="formation-modal__cta">
                S&apos;inscrire à cette formation
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
