import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImg from "@/assets/partenaire-hero.png";
import { Reveal } from "@/components/Reveal/Reveal";
import {
  fetchPublicPartners,
  fetchPublicBecomePartner,
} from "@/services/publicPartnerService";
import type {
  GroupedPartners,
  PublicBecomePartner,
  PublicPartner,
} from "@/interfaces/publicPartner.types";
import { resolveMediaUrl } from "@/utils/media";
import "./Partners.css";

const ITEMS_PER_PAGE = 3; // On affiche exactement 3 partenaires par page !

const CATEGORY_LABELS: Record<PublicPartner["categorie"], string> = {
  ENTREPRISE: "Entreprise",
  INSTITUTIONNEL: "Institutionnel",
  EDUCATIF: "Éducatif",
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

/* =========================================================
   COMPOSANT BOUTONS DE PAGINATION (1 2 3...)
========================================================= */

const PaginationControls = ({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination-container">
      <button
        type="button"
        className="page-btn page-btn-nav"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        style={{ opacity: currentPage === 1 ? 0.4 : 1 }}
      >
        ← Précédent
      </button>

      {Array.from({ length: totalPages }, (_, index) => {
        const pageNumber = index + 1;
        return (
          <button
            key={pageNumber}
            type="button"
            className={`page-btn ${currentPage === pageNumber ? "active" : ""}`}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        );
      })}

      <button
        type="button"
        className="page-btn page-btn-nav"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        style={{ opacity: currentPage === totalPages ? 0.4 : 1 }}
      >
        Suivant →
      </button>
    </div>
  );
};

/* =========================================================
   CARTE EN FORME DE ROND
========================================================= */

const PartnerCardRound = ({
  partner,
  onDiscover,
}: {
  partner: PublicPartner;
  onDiscover: (partner: PublicPartner) => void;
}) => {
  return (
    <article className="partner-card-round" onClick={() => onDiscover(partner)}>
      <div className="partner-logo-mini">
        {partner.logo ? (
          <img src={resolveMediaUrl(partner.logo)} alt={partner.nom} />
        ) : (
          <span className="partner-logo-placeholder" style={{ fontSize: "20px" }}>
            {getInitials(partner.nom)}
          </span>
        )}
      </div>

      <span className="partner-badge">
        {CATEGORY_LABELS[partner.categorie]}
      </span>

      <h3>{partner.nom}</h3>

      <button type="button" className="btn-discover">
        Découvrir
        <span className="arrow">→</span>
      </button>
    </article>
  );
};

/* =========================================================
   CARTE LUXUEUSE (RECTANGLE POUR CATÉGORIES)
========================================================= */

const PartnerCardLuxury = ({
  partner,
  onDiscover,
}: {
  partner: PublicPartner;
  onDiscover: (partner: PublicPartner) => void;
}) => {
  return (
    <article className="partner-card-luxury-scroll">
      <div className="partner-logo-circle">
        {partner.logo ? (
          <img src={resolveMediaUrl(partner.logo)} alt={partner.nom} />
        ) : (
          <span className="partner-logo-placeholder">
            {getInitials(partner.nom)}
          </span>
        )}
      </div>

      <div className="partner-info">
        <span className="partner-badge">
          {CATEGORY_LABELS[partner.categorie]}
        </span>

        <h3>{partner.nom}</h3>

        <p>
          {partner.description ||
            "Partenaire stratégique engagé aux côtés de YMS pour soutenir l'excellence de la jeunesse."}
        </p>

        <button
          type="button"
          className="btn-discover"
          onClick={() => onDiscover(partner)}
        >
          Découvrir le partenaire
          <span className="arrow">→</span>
        </button>
      </div>
    </article>
  );
};

/* =========================================================
   SECTION "ILS NOUS FONT CONFIANCE" AVEC PAGINATION (3 PAR PAGE)
========================================================= */

const AllPartnersSection = ({
  partners,
  onDiscover,
}: {
  partners: PublicPartner[];
  onDiscover: (partner: PublicPartner) => void;
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(partners.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentPartners = partners.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <section id="all-partners" className="partners-section">
      <div className="partners-container">
        <div className="section-header-center">
          <span className="section-tag">ÉCOSYSTÈME D'EXCELLENCE</span>
          <h2>
            Ils nous font <span>Confiance</span>
          </h2>
          <p>
            Découvrez les entreprises et institutions visionnaires qui soutiennent nos actions au quotidien.
          </p>
        </div>

        {/* AFFICHAGE DES 3 CARTES RONDES DE LA PAGE ACTIVE */}
        <div className="partners-circle-grid">
          {currentPartners.map((partner) => (
            <PartnerCardRound
              key={partner.id}
              partner={partner}
              onDiscover={onDiscover}
            />
          ))}
        </div>

        {/* BOUTONS DE PAGINATION 1 2 3... */}
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
};

/* =========================================================
   SECTION CATÉGORIE AVEC PAGINATION (3 PAR PAGE)
========================================================= */

const PartnerCategorySection = ({
  title,
  subtitle,
  partners,
  onDiscover,
}: {
  title: string;
  subtitle: string;
  partners: PublicPartner[];
  onDiscover: (partner: PublicPartner) => void;
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  if (partners.length === 0) return null;

  const totalPages = Math.ceil(partners.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentPartners = partners.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <section className="partners-section partners-section-alt">
      <div className="partners-container">
        <div className="category-header">
          <div className="category-header-text">
            <span className="section-tag">CATÉGORIE</span>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
        </div>

        {/* GRILLE DES 3 PARTENAIRES DE LA PAGE ACTIVE */}
        <div className="partners-category-grid">
          {currentPartners.map((partner) => (
            <PartnerCardLuxury
              key={partner.id}
              partner={partner}
              onDiscover={onDiscover}
            />
          ))}
        </div>

        {/* BOUTONS DE PAGINATION 1 2 3... */}
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
};

/* =========================================================
   MODAL DETAIL
========================================================= */

const PartnerModal = ({
  partner,
  onClose,
}: {
  partner: PublicPartner;
  onClose: () => void;
}) => {
  return (
    <div className="partner-modal-overlay" onClick={onClose}>
      <div className="partner-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="partner-modal-close"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="partner-logo-circle" style={{ width: "100px", height: "100px", margin: "0 auto 20px" }}>
          {partner.logo ? (
            <img src={resolveMediaUrl(partner.logo)} alt={partner.nom} />
          ) : (
            <span className="partner-logo-placeholder" style={{ fontSize: "28px" }}>
              {getInitials(partner.nom)}
            </span>
          )}
        </div>

        <span className="partner-badge">
          {CATEGORY_LABELS[partner.categorie]}
        </span>

        <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "28px", margin: "10px 0 15px", color: "#fff" }}>
          {partner.nom}
        </h3>

        <p style={{ color: "var(--text-sub)", fontSize: "15px", lineHeight: "1.7", marginBottom: "30px" }}>
          {partner.description ||
            "Partenaire d'excellence engagé à nos côtés pour le développement des compétences de la jeunesse."}
        </p>

        {partner.siteWeb ? (
          <a
            href={partner.siteWeb}
            target="_blank"
            rel="noreferrer"
            className="btn-gold-primary"
            style={{ display: "inline-block" }}
          >
            Visiter le site officiel →
          </a>
        ) : (
          <span style={{ color: "var(--text-sub)", fontStyle: "italic", fontSize: "13px" }}>
            Aucun site web disponible pour ce partenaire.
          </span>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   DEFAULT CTA
========================================================= */

const DEFAULT_BECOME_PARTNER: PublicBecomePartner = {
  titre: "Devenez Partenaire de YMS",
  description:
    "Rejoignez notre écosystème d'excellence et participez activement à la création d'opportunités pour la jeunesse malgache.",
  boutonTexte: "Devenir Partenaire",
  boutonLien: "/contact",
};

/* =========================================================
   PAGE PRINCIPALE
========================================================= */

const Partners = () => {
  const [grouped, setGrouped] = useState<GroupedPartners | null>(null);
  const [becomePartner, setBecomePartner] = useState<PublicBecomePartner | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPartner, setSelectedPartner] = useState<PublicPartner | null>(null);

  useEffect(() => {
    Promise.all([fetchPublicPartners(), fetchPublicBecomePartner()])
      .then(([partnersData, becomePartnerData]) => {
        setGrouped(partnersData);
        setBecomePartner(becomePartnerData);
      })
      .catch(() => {
        setError("Impossible de charger la liste des partenaires pour le moment.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const cta = becomePartner ?? DEFAULT_BECOME_PARTNER;

  return (
    <main className="partners-page">
      {/* HERO SECTION */}
      <section className="partners-hero">
        <div className="hero-bg-blur" />
        <div className="partners-container hero-content-split">
          <Reveal className="hero-text-side slide-right">
            <span className="hero-badge">YOUTH MALAGASY SERVICE</span>
            <h1 className="hero-title">
              Construisons ensemble <br />
              <span className="cursive-gold">l'Avenir</span> de la Jeunesse
            </h1>
            <p className="hero-subtitle">
              yms s’associe aux plus grandes entreprises, institutions et établissements d’enseignement
              afin de bâtir un réseau d'excellence au service de la jeunesse.
            </p>
            <div className="hero-buttons">
              <a href="#all-partners" className="btn-gold-primary">
                Explorer les Partenaires
              </a>
            </div>
          </Reveal>

          <Reveal className="hero-visual-side slide-left" delay={200}>
            <div className="hero-image-wrapper">
              <img src={heroImg} alt="Jeune malgache - Partenaire YMS" className="hero-img-main" />
              <div className="hero-image-backdrop" />
              <div className="hero-floating-card">
                <strong>+{grouped ? grouped.tous.length : '...'}</strong>
                <span>Partenaires<br />Engagés</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CHARGEMENT */}
      {isLoading && (
        <section className="partners-section">
          <p style={{ textAlign: "center", color: "var(--gold-primary)" }}>
            Chargement de notre réseau de partenaires...
          </p>
        </section>
      )}

      {/* ERREUR */}
      {error && (
        <section className="partners-section">
          <p style={{ textAlign: "center", color: "#ef4444" }}>{error}</p>
        </section>
      )}

      {/* PARTENAIRES AVEC PAGINATION */}
      {!isLoading && !error && grouped && (
        <>
          {/* TOUS LES PARTENAIRES (CADRES RONDS + BOUTONS 1 2 3) */}
          <AllPartnersSection
            partners={grouped.tous}
            onDiscover={setSelectedPartner}
          />

          {/* CATÉGORIES AVEC BOUTONS 1 2 3 */}
          <PartnerCategorySection
            title="Partenaires Entreprises"
            subtitle="Acteurs économiques majeurs favorisant l'insertion professionnelle et le soutien aux projets innovants."
            partners={grouped.entreprise}
            onDiscover={setSelectedPartner}
          />

          <PartnerCategorySection
            title="Partenaires Institutionnels"
            subtitle="Institutions publiques et internationales appuyant notre mission d'impact national."
            partners={grouped.institutionnel}
            onDiscover={setSelectedPartner}
          />

          <PartnerCategorySection
            title="Partenaires Éducatifs"
            subtitle="Universités et centres de formation formant les leaders et talents de demain."
            partners={grouped.educatif}
            onDiscover={setSelectedPartner}
          />
        </>
      )}

      {/* SECTION CTA */}
      <section className="cta-section-luxury">
        <div className="cta-bg-glow" />

        <div className="partners-container cta-grid">
          <div className="cta-text">
            <span className="section-tag">REJOIGNEZ-NOUS</span>
            <h2>{cta.titre}</h2>
            <p>{cta.description}</p>

            <div className="cta-features">
              <div className="cta-feature-item">
                <span>✦</span>
                <span>Un rayonnement de votre marque auprès de la jeunesse</span>
              </div>
              <div className="cta-feature-item">
                <span>✦</span>
                <span>Un engagement RSE fort et mesurable</span>
              </div>
            </div>

            <Link to={cta.boutonLien || "/contact"} className="btn-gold-primary">
              {cta.boutonTexte || "Devenir Partenaire"} →
            </Link>
          </div>
        </div>
      </section>

      {/* MODAL DETAIL */}
      {selectedPartner && (
        <PartnerModal
          partner={selectedPartner}
          onClose={() => setSelectedPartner(null)}
        />
      )}
    </main>
  );
};

export default Partners;