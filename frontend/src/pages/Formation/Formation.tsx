import { useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero/PageHero";
import { FilterBar } from "@/components/FilterBar/FilterBar";
import { FormationCard } from "@/components/FormationCard/FormationCard";
import { Modal } from "@/components/Modal/Modal";
import { getFormations } from "@/data/formations.data";
import type { Formation, NiveauFormation } from "@/interfaces/formation.types";
import "./Formation.css";

const ALL_CATEGORIES = "toutes";
const ALL_NIVEAUX = "tous";

/**
 * Page publique « Formations ».
 * Récupère le catalogue (mock aujourd'hui, API demain), permet de
 * chercher par mot-clé et de filtrer par catégorie / niveau, puis
 * affiche chaque formation dans une grille de cartes. Un clic sur
 * « En savoir plus » ouvre la fiche complète dans une fenêtre modale.
 */
export function Formation() {
  const formations = useMemo(() => getFormations(), []);

  const [search, setSearch] = useState("");
  const [categorie, setCategorie] = useState(ALL_CATEGORIES);
  const [niveau, setNiveau] = useState(ALL_NIVEAUX);
  const [activeFormation, setActiveFormation] = useState<Formation | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(formations.map((formation) => formation.categorie ?? ""))).filter(Boolean);
    return unique.sort((a, b) => a.localeCompare(b));
  }, [formations]);

  const niveaux = useMemo(() => {
    const unique = Array.from(
      new Set(
        formations
          .map((formation) => formation.niveau)
          .filter((value): value is NiveauFormation => Boolean(value))
      )
    );
    return unique.sort((a, b) => a.localeCompare(b));
  }, [formations]);

  const filteredFormations = useMemo(() => {
    const query = search.trim().toLowerCase();

    return formations.filter((formation) => {
      const matchesQuery =
        query.length === 0 ||
        formation.titre.toLowerCase().includes(query) ||
        Boolean(formation.formateur?.toLowerCase().includes(query));
      const matchesCategorie = categorie === ALL_CATEGORIES || formation.categorie === categorie;
      const matchesNiveau =
        niveau === ALL_NIVEAUX || (Boolean(formation.niveau) && formation.niveau === niveau);

      return matchesQuery && matchesCategorie && matchesNiveau;
    });
  }, [formations, search, categorie, niveau]);

  return (
    <main className="page formation-page">
      <PageHero
        eyebrow="Formations YMS"
        title="Des compétences concrètes pour avancer"
        description="Numérique, entrepreneuriat, communication : nos formations sont pensées avec des professionnels pour donner à chaque jeune des outils utilisables dès le lendemain."
      />

      <div className="formation-page__content">
        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Rechercher une formation ou un formateur…"
          resultCount={filteredFormations.length}
          resultLabel={filteredFormations.length > 1 ? "formations trouvées" : "formation trouvée"}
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
            ...(niveaux.length > 0
              ? [
                  {
                    id: "niveau",
                    label: "Niveau",
                    value: niveau,
                    onChange: setNiveau,
                    options: [
                      { value: ALL_NIVEAUX, label: "Tous" },
                      ...niveaux.map((item) => ({ value: item, label: item })),
                    ],
                  },
                ]
              : []),
          ]}
        />

        {filteredFormations.length > 0 ? (
          <div className="formation-page__grid">
            {filteredFormations.map((formation) => (
              <FormationCard
                key={formation.id}
                formation={formation}
                onOpenDetail={setActiveFormation}
              />
            ))}
          </div>
        ) : (
          <p className="formation-page__empty">
            Aucune formation ne correspond à cette recherche pour le moment.
          </p>
        )}
      </div>

      <Modal
        isOpen={activeFormation !== null}
        onClose={() => setActiveFormation(null)}
        titleId="formation-modal-title"
      >
        {activeFormation && (
          <div className="formation-modal">
            <img
              src={activeFormation.image ?? ""}
              alt={activeFormation.titre}
              className="formation-modal__image"
            />
            <div className="formation-modal__body">
              <span className="formation-modal__categorie">{activeFormation.categorie}</span>
              <h2 id="formation-modal-title" className="formation-modal__title">
                {activeFormation.titre}
              </h2>
              <p className="formation-modal__description">{activeFormation.description}</p>

              {activeFormation.pointsForts && activeFormation.pointsForts.length > 0 && (
                <ul className="formation-modal__points">
                  {activeFormation.pointsForts.map((point) => (
                    <li key={point}>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
              )}

              {(activeFormation.formateur ||
                activeFormation.duree ||
                activeFormation.niveau ||
                activeFormation.prochaineSession ||
                typeof activeFormation.placesDisponibles === "number") && (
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
                  {activeFormation.niveau && (
                    <div>
                      <dt>Niveau</dt>
                      <dd>{activeFormation.niveau}</dd>
                    </div>
                  )}
                  {activeFormation.prochaineSession && (
                    <div>
                      <dt>Prochaine session</dt>
                      <dd>{activeFormation.prochaineSession}</dd>
                    </div>
                  )}
                  {typeof activeFormation.placesDisponibles === "number" && (
                    <div>
                      <dt>Places disponibles</dt>
                      <dd>{activeFormation.placesDisponibles}</dd>
                    </div>
                  )}
                </dl>
              )}

              <a href="/contact" className="formation-modal__cta">
                S'inscrire à cette formation
              </a>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
