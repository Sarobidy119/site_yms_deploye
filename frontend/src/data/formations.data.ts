import type { CatalogueFormation } from "@/interfaces/formation.types";

/**
 * Contenu réel des formations actuellement proposées.
 *
 * ⚠️ Liste volontairement courte pour le moment : d'autres
 * formations seront ajoutées dès que le back-office (admin CRUD,
 * voir cahier des charges section « 5. Gestion Formations ») sera
 * branché sur l'API. En attendant, ce fichier reste le seul endroit
 * à modifier — la page ne consomme que `getFormations()`.
 *
 * Les images sont des visuels temporaires (à remplacer par l'admin).
 * Le paramètre `fm=webp` demande volontairement un format léger,
 * conformément à la consigne du projet (images au format .webp).
 */
export const FORMATIONS: CatalogueFormation[] = [
  {
    id: "fmt-miss-mister-mannequinat",
    titre: "Miss • Mister • Mannequinat",
    description: "Nous accompagnons les jeunes passionnés vers l'excellence.",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Mannequinat",
    pointsForts: [
      "Mannequinat professionnel",
      "Défilé & posture",
      "Confiance en soi",
      "Univers Miss & Mister",
    ],
    publiee: true,
  },
  {
    id: "fmt-coaching-danse",
    titre: "Coaching & Formation en Danse",
    description: "Des coachs professionnels pour toutes vos occasions.",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Danse",
    pointsForts: [
      "Mariage & événements familiaux",
      "Chorégraphies personnalisées",
      "Clips vidéo & animations",
      "Écoles & universités",
    ],
    publiee: true,
  },
  {
    id: "fmt-cours-de-danse",
    titre: "Cours de danse",
    description:
      "Des cours réguliers pour apprendre, progresser et prendre plaisir à danser, quel que soit le niveau de départ.",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Danse",
    niveau: "Tous niveaux",
    publiee: true,
  },
];

/** Point d'accès unique aux formations — futur remplacement par un fetch API. */
export function getFormations(): CatalogueFormation[] {
  return FORMATIONS.filter((formation) => formation.publiee);
}
