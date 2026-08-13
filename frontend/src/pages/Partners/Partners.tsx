import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  fetchPublicPartners,
  fetchPublicBecomePartner,
} from "@/services/publicPartnerService";
import type {
  GroupedPartners,
  PublicBecomePartner,
  PublicPartner,
} from "@/interfaces/publicPartner.types";
import "./Partners.css";

const API_ORIGIN = "http://localhost:4000";

const CATEGORY_LABELS: Record<
  PublicPartner["categorie"],
  "Entreprise" | "Institutionnel" | "Éducatif"
> = {
  ENTREPRISE: "Entreprise",
  INSTITUTIONNEL: "Institutionnel",
  EDUCATIF: "Éducatif",
};

const getCategoryClass = (
  categorie: PublicPartner["categorie"]
) => {
  switch (categorie) {
    case "ENTREPRISE":
      return "category-business";

    case "INSTITUTIONNEL":
      return "category-institution";

    case "EDUCATIF":
      return "category-education";

    default:
      return "";
  }
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

/* =========================================================
   PARTNER CARD
========================================================= */

const PartnerCard = ({
  partner,
  onDiscover,
}: {
  partner: PublicPartner;
  onDiscover: (partner: PublicPartner) => void;
}) => {
  return (
    <article className="partner-card">
      <div className="partner-logo">
        {partner.logo ? (
          <img
            src={`${API_ORIGIN}${partner.logo}`}
            alt={partner.nom}
          />
        ) : (
          <span>{getInitials(partner.nom)}</span>
        )}
      </div>

      <div className="partner-card-content">
        <span
          className={`partner-category ${getCategoryClass(
            partner.categorie
          )}`}
        >
          {CATEGORY_LABELS[partner.categorie]}
        </span>

        <h3>{partner.nom}</h3>

        <p>
          {partner.description ||
            "Partenaire de Youth Malagasy Service."}
        </p>

        <button
          type="button"
          className="partner-link"
          onClick={() => onDiscover(partner)}
        >
          Découvrir
          <span>→</span>
        </button>
      </div>
    </article>
  );
};

/* =========================================================
   PARTNER SECTION
========================================================= */

const PartnerSection = ({
  title,
  description,
  categorie,
  partners,
  onDiscover,
}: {
  title: string;
  description: string;
  categorie: PublicPartner["categorie"];
  partners: PublicPartner[];
  onDiscover: (partner: PublicPartner) => void;
}) => {
  if (partners.length === 0) return null;

  return (
    <section className="partners-category-section">
      <div className="partners-section-heading">
        <div className="heading-icon">
          {categorie === "ENTREPRISE" && "▣"}
          {categorie === "INSTITUTIONNEL" && "◆"}
          {categorie === "EDUCATIF" && "✦"}
        </div>

        <div>
          <span className="section-label">
            NOS PARTENAIRES
          </span>

          <h2>{title}</h2>

          <p>{description}</p>
        </div>
      </div>

      <div className="partners-grid">
        {partners.map((partner) => (
          <PartnerCard
            key={partner.id}
            partner={partner}
            onDiscover={onDiscover}
          />
        ))}
      </div>
    </section>
  );
};

/* =========================================================
   PARTNER DETAIL MODAL
========================================================= */

const PartnerDetailModal = ({
  partner,
  onClose,
}: {
  partner: PublicPartner;
  onClose: () => void;
}) => {
  return (
    <div
      className="partner-modal-overlay"
      onClick={onClose}
    >
      <div
        className="partner-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="partner-modal-close"
          onClick={onClose}
          aria-label="Fermer"
        >
          ✕
        </button>

        <div className="partner-modal-logo">
          {partner.logo ? (
            <img
              src={`${API_ORIGIN}${partner.logo}`}
              alt={partner.nom}
            />
          ) : (
            <span>{getInitials(partner.nom)}</span>
          )}
        </div>

        <span
          className={`partner-category ${getCategoryClass(
            partner.categorie
          )}`}
        >
          {CATEGORY_LABELS[partner.categorie]}
        </span>

        <h3>{partner.nom}</h3>

        <p>
          {partner.description ||
            "Partenaire de Youth Malagasy Service."}
        </p>

        {partner.siteWeb ? (
          <a
            className="partner-modal-website"
            href={partner.siteWeb}
            target="_blank"
            rel="noreferrer"
          >
            Visiter le site web
            <span>→</span>
          </a>
        ) : (
          <p className="partner-modal-no-website">
            Ce partenaire n'a pas encore de site web.
          </p>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   DEFAULT CTA
========================================================= */

const DEFAULT_BECOME_PARTNER: PublicBecomePartner = {
  titre: "Devenez partenaire de YMS",

  description:
    "Ensemble, créons davantage d'opportunités pour les jeunes. Rejoignez les entreprises, institutions et acteurs éducatifs qui s'engagent aux côtés de YMS.",

  boutonTexte: "Devenir partenaire",

  boutonLien: "/contact",
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

const Partners = () => {
  const [grouped, setGrouped] =
    useState<GroupedPartners | null>(null);

  const [becomePartner, setBecomePartner] =
    useState<PublicBecomePartner | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [selectedPartner, setSelectedPartner] =
    useState<PublicPartner | null>(null);

  /* =======================================================
     LOAD DATA
  ======================================================= */

  useEffect(() => {
    Promise.all([
      fetchPublicPartners(),
      fetchPublicBecomePartner(),
    ])
      .then(([partnersData, becomePartnerData]) => {
        setGrouped(partnersData);
        setBecomePartner(becomePartnerData);
      })
      .catch(() => {
        setError(
          "Impossible de charger les partenaires pour le moment."
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const cta =
    becomePartner ?? DEFAULT_BECOME_PARTNER;

  const isExternalLink =
    cta.boutonLien?.startsWith("http");

  return (
    <main className="partners-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="partners-hero">
        <div className="hero-decoration hero-decoration-one" />
        <div className="hero-decoration hero-decoration-two" />
        <div className="hero-decoration hero-decoration-three" />

        <div className="partners-container hero-content">

          <div className="hero-text">

            <div className="breadcrumb">
              <span>Accueil</span>
              <span>/</span>
              <strong>Partenaires</strong>
            </div>

            <span className="hero-label">
              NOS PARTENAIRES
            </span>

            <h1>
              Construisons ensemble
              <span>
                {" "}
                l'avenir de la jeunesse.
              </span>
            </h1>

            <p>
              YMS collabore avec des entreprises, des
              institutions et des établissements éducatifs
              engagés pour offrir davantage d'opportunités
              aux jeunes malgaches.
            </p>

            <div className="hero-line">
              <span />
              <span />
              <span />
            </div>

          </div>

          {/* =================================================
              HERO VISUAL
          ================================================= */}

          <div className="hero-visual">

            <div className="hero-circle hero-circle-large">

              <div className="hero-circle hero-circle-medium">

                <div className="hero-circle hero-circle-small">
                  <span>YMS</span>
                </div>

              </div>

            </div>

            <div className="floating-card floating-card-one">

              <span>✦</span>

              <div>
                <strong>
                  Collaboration
                </strong>

                <small>
                  Créer ensemble
                </small>
              </div>

            </div>

            <div className="floating-card floating-card-two">

              <span>◆</span>

              <div>
                <strong>
                  Opportunités
                </strong>

                <small>
                  Pour les jeunes
                </small>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          LOADING
      ===================================================== */}

      {isLoading && (
        <section className="partners-overview">
          <div className="partners-container">
            <p style={{ textAlign: "center" }}>
              Chargement des partenaires...
            </p>
          </div>
        </section>
      )}

      {/* =====================================================
          ERROR
      ===================================================== */}

      {error && (
        <section className="partners-overview">
          <div className="partners-container">
            <p
              style={{
                textAlign: "center",
                color: "#b91c1c",
              }}
            >
              {error}
            </p>
          </div>
        </section>
      )}

      {/* =====================================================
          PARTNERS CONTENT
      ===================================================== */}

      {!isLoading && !error && grouped && (
        <>

          {/* =================================================
              OVERVIEW
          ================================================= */}

          {grouped.tous.length > 0 && (
            <section className="partners-overview">

              <div className="partners-container">

                <div className="section-title-centered">

                  <span className="section-label">
                    NOTRE RÉSEAU
                  </span>

                  <h2>
                    Ils nous font confiance
                  </h2>

                  <div className="gold-divider">
                    <span />
                    <i />
                    <span />
                  </div>

                  <p>
                    Découvrez les organisations qui
                    accompagnent YMS dans sa mission
                    de développement des talents et
                    des opportunités pour la jeunesse.
                  </p>

                </div>

                <div className="partners-grid overview-grid">

                  {grouped.tous.map((partner) => (
                    <PartnerCard
                      key={partner.id}
                      partner={partner}
                      onDiscover={setSelectedPartner}
                    />
                  ))}

                </div>

              </div>

            </section>
          )}

          {/* =================================================
              EMPTY STATE
          ================================================= */}

          {grouped.tous.length === 0 && (
            <section className="partners-overview">

              <div className="partners-container">

                <p style={{ textAlign: "center" }}>
                  Aucun partenaire n'est publié
                  pour le moment.
                </p>

              </div>

            </section>
          )}

          {/* =================================================
              ENTREPRISES
          ================================================= */}

          <PartnerSection
            categorie="ENTREPRISE"
            title="Partenaires entreprises"
            description="Des entreprises engagées aux côtés de la jeunesse pour favoriser l'emploi, l'expérience professionnelle et l'entrepreneuriat."
            partners={grouped.entreprise}
            onDiscover={setSelectedPartner}
          />

          {/* =================================================
              INSTITUTIONNELS
          ================================================= */}

          <PartnerSection
            categorie="INSTITUTIONNEL"
            title="Partenaires institutionnels"
            description="Des institutions qui contribuent au développement de projets et d'initiatives en faveur de la jeunesse malgache."
            partners={grouped.institutionnel}
            onDiscover={setSelectedPartner}
          />

          {/* =================================================
              ÉDUCATIFS
          ================================================= */}

          <PartnerSection
            categorie="EDUCATIF"
            title="Partenaires éducatifs"
            description="Des acteurs de l'éducation qui participent au développement des compétences et des talents des jeunes."
            partners={grouped.educatif}
            onDiscover={setSelectedPartner}
          />

        </>
      )}

      {/* =====================================================
          CTA — DEVENIR PARTENAIRE
      ===================================================== */}

      <section className="become-partner">

        <div className="cta-decoration cta-decoration-one" />
        <div className="cta-decoration cta-decoration-two" />

        <div className="partners-container">

          <div className="cta-content">

            <span className="hero-label">
              REJOIGNEZ NOTRE RÉSEAU
            </span>

            <h2>{cta.titre}</h2>

            {cta.description && (
              <p>{cta.description}</p>
            )}

            {/* =================================================
                BENEFITS
            ================================================= */}

            <div className="cta-benefits">

              <div>
                <span>✓</span>
                <p>
                  Valoriser votre engagement
                </p>
              </div>

              <div>
                <span>✓</span>
                <p>
                  Participer à des initiatives jeunesse
                </p>
              </div>

              <div>
                <span>✓</span>
                <p>
                  Créer des opportunités professionnelles
                </p>
              </div>

            </div>

            {/* =================================================
                CTA BUTTON
            ================================================= */}

            {cta.boutonTexte &&
              cta.boutonLien &&
              (isExternalLink ? (
                <a
                  className="cta-button"
                  href={cta.boutonLien}
                  target="_blank"
                  rel="noreferrer"
                >
                  {cta.boutonTexte}
                  <span>→</span>
                </a>
              ) : (
                <Link
                  className="cta-button"
                  to={cta.boutonLien}
                >
                  {cta.boutonTexte}
                  <span>→</span>
                </Link>
              ))}

          </div>

          {/* =================================================
              CTA SYMBOL
          ================================================= */}

          <div className="cta-symbol">

            <div className="cta-ring ring-one" />
            <div className="cta-ring ring-two" />

            <div className="cta-ring ring-three">
              <span>YMS</span>
            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          PARTNER DETAIL MODAL
      ===================================================== */}

      {selectedPartner && (
        <PartnerDetailModal
          partner={selectedPartner}
          onClose={() => setSelectedPartner(null)}
        />
      )}

    </main>
  );
};

export default Partners;