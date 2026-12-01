import type { CatalogueFormation, Formation } from "@/interfaces/formation.types";
import homeAboutBg from "@/assets/home-about-bg.jpg";
import partenaireBg from "@/assets/partenaire-bg.jpg";
import contactBg from "@/assets/contact-bg.jpg";
import team05 from "@/assets/team/team-05.webp";

export const STATIC_FORMATIONS_RAW: Formation[] = [
  {
    id: 1,
    titre: "Lancer son projet créatif",
    description:
      "Passez de l’idée à l’action : positionnement, réseau et outils concrets pour démarrer.",
    formateur: "Miora Randria",
    date: "2026-10-21T21:00:00.000Z",
    duree: "1 journée",
    lieu: "Antananarivo",
    image: team05,
    lienInscription: "/contact",
    videoUrl: null,
    videoSource: null,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:58.754Z",
    updatedAt: "2026-08-18T08:00:58.754Z",
  },
  {
    id: 2,
    titre: "Créer du contenu qui vous ressemble",
    description:
      "Découvrez les fondamentaux de la photo, de la vidéo et de la narration pour raconter vos projets.",
    formateur: "Tiana Andriam",
    date: "2026-10-02T21:00:00.000Z",
    duree: "3 jours",
    lieu: "YMS Studio",
    image: partenaireBg,
    lienInscription: "/contact",
    videoUrl: null,
    videoSource: null,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:58.754Z",
    updatedAt: "2026-08-18T08:00:58.754Z",
  },
  {
    id: 3,
    titre: "Prendre la parole avec impact",
    description:
      "Une formation pratique pour gagner en confiance, structurer vos idées et faire entendre votre voix.",
    formateur: "Nadia Rakoto",
    date: "2026-09-17T21:00:00.000Z",
    duree: "2 jours",
    lieu: "Antananarivo",
    image: contactBg,
    lienInscription: "/contact",
    videoUrl: null,
    videoSource: null,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:58.754Z",
    updatedAt: "2026-08-18T08:00:58.754Z",
  },
];

export const FORMATIONS: CatalogueFormation[] = STATIC_FORMATIONS_RAW.map((formation) => ({
  id: String(formation.id),
  titre: formation.titre,
  description: formation.description,
  image: formation.image || homeAboutBg,
  categorie: formation.lieu || "Formation YMS",
  duree: formation.duree || undefined,
  formateur: formation.formateur || undefined,
  prochaineSession: formation.date
    ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(new Date(formation.date))
    : undefined,
  publiee: formation.statut === "PUBLISHED",
}));

export function getFormations(): CatalogueFormation[] {
  return FORMATIONS.filter((formation) => formation.publiee);
}
