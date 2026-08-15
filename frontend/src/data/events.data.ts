import type { PublicEventItem } from "@/interfaces/event.types";

/**
 * Contenu de démonstration pour la page Événement.
 *
 * ⚠️ Données statiques temporaires : dès que l'API exposera
 * GET /api/evenements, ce tableau sera remplacé par un appel réseau
 * (voir `src/services/event.service.ts` à créer). La page ne consomme
 * que `getEvents()` pour que ce remplacement reste isolé ici.
 */
export const EVENTS: PublicEventItem[] = [
  {
    id: "evt-01",
    nom: "Forum des Métiers & de l'Emploi",
    description:
      "Une journée pour rencontrer des recruteurs, découvrir des filières porteuses et déposer son CV directement auprès des entreprises partenaires.",
    date: "2026-09-20",
    heure: "09h00 - 16h00",
    lieu: "Alliance Française de Fianarantsoa",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Emploi",
    publie: true,
    lienInscription: "https://youthmalagasyservice.netlify.app/",
  },
  {
    id: "evt-02",
    nom: "Hackathon Jeunesse Malagasy",
    description:
      "48h pour imaginer des solutions numériques aux défis locaux, en équipe et encadré par des mentors tech. Prix à la clé pour les meilleurs projets.",
    date: "2026-10-11",
    heure: "08h00",
    lieu: "Campus Ankatso, Antananarivo",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Numérique",
    publie: true,
    video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    lienInscription: "https://youthmalagasyservice.netlify.app/",
  },
  {
    id: "evt-03",
    nom: "Journée Portes Ouvertes YMS",
    description:
      "Découvrez nos programmes, échangez avec notre équipe et rencontrez d'anciens bénéficiaires venus partager leur parcours.",
    date: "2026-11-07",
    heure: "10h00 - 15h00",
    lieu: "Siège Youth Malagasy Service, Fianarantsoa",
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Communauté",
    publie: true,
    lienInscription: "https://youthmalagasyservice.netlify.app/",
  },
  {
    id: "evt-04",
    nom: "Conférence : Réussir son insertion professionnelle",
    description:
      "Des professionnels de plusieurs secteurs partagent leurs conseils concrets pour préparer un entretien et construire un projet professionnel solide.",
    date: "2026-06-18",
    heure: "14h00 - 17h00",
    lieu: "Alliance Française de Fianarantsoa",
    image:
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Emploi",
    publie: true,
    lienInscription: "https://youthmalagasyservice.netlify.app/",
  },
  {
    id: "evt-05",
    nom: "Atelier Bilan de Compétences",
    description:
      "Un temps collectif pour faire le point sur ses acquis, ses envies et bâtir un plan d'action réaliste vers son prochain projet.",
    date: "2026-04-25",
    heure: "09h00 - 12h00",
    lieu: "Bureau YMS, Fianarantsoa",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Communauté",
    publie: true,
  },
  {
    id: "evt-06",
    nom: "Soirée de Clôture des Formations 2026",
    description:
      "Remise des attestations aux bénéficiaires de nos programmes de formation de l'année, en présence des partenaires et des familles.",
    date: "2025-12-14",
    heure: "17h00",
    lieu: "Alliance Française de Fianarantsoa",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Communauté",
    publie: true,
  },
  {
    id: "evt-07",
    nom: "Hôtesses & Animation Événementielle",
    description:
      "Accueil, animation commerciale, promotion & vente, lancement de produits : une présence élégante et professionnelle pour dynamiser vos événements.",
    date: "2026-09-01",
    heure: "Sur devis",
    lieu: "Sur toute la région, selon vos besoins",
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Événementiel",
    publie: true,
  },
  {
    id: "evt-08",
    nom: "Mannequins & Défilé de Mode",
    description:
      "Fashion show, shooting mode, présentation de collections et vitrine de marque : sublimez votre image avec nos mannequins professionnels.",
    date: "2026-09-01",
    heure: "Sur devis",
    lieu: "Sur toute la région, selon vos besoins",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fm=webp&fit=crop&w=900&q=80",
    categorie: "Événementiel",
    publie: true,
  },
];

/** Point d'accès unique aux événements — futur remplacement par un fetch API. */
export function getEvents(): PublicEventItem[] {
  return EVENTS.filter((event) => event.publie);
}
