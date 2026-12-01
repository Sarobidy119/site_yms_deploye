import type { Opportunity } from "@/interfaces/opportunity.types";
import homeAboutBg from "@/assets/home-about-bg.jpg";
import partnerHandshake from "@/assets/partner-handshake.webp";
import contactBg from "@/assets/contact-bg.jpg";
import partenaireHero from "@/assets/partenaire-hero.png";
import team01 from "@/assets/team/team-01.webp";
import team02 from "@/assets/team/team-02.webp";
import team03 from "@/assets/team/team-03.webp";
import team04 from "@/assets/team/team-04.webp";
import team05 from "@/assets/team/team-05.webp";
import team06 from "@/assets/team/team-06.webp";
import team07 from "@/assets/team/team-07.webp";

export const STATIC_OPPORTUNITIES: Opportunity[] = [
  {
    id: 1,
    titre: "Casting : visages de la nouvelle campagne YMS",
    description:
      "Participez à une campagne qui célèbre les talents, les parcours et l’énergie de la jeunesse malgache.",
    type: "CONCOURS",
    organisation: "Youth Malagasy Service",
    lieu: "Antananarivo",
    dateLimite: "2026-10-15T20:59:59.000Z",
    lienCandidature: "/contact",
    image: team06,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:56.797Z",
    updatedAt: "2026-08-18T08:00:56.797Z",
  },
  {
    id: 2,
    titre: "Stage en communication digitale",
    description:
      "Accompagnez notre équipe sur la création de contenus, la couverture d’événements et les réseaux sociaux.",
    type: "STAGE",
    organisation: "Youth Malagasy Service",
    lieu: "Antananarivo · Hybride",
    dateLimite: "2026-10-30T20:59:59.000Z",
    lienCandidature: "/contact",
    image: team03,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:56.797Z",
    updatedAt: "2026-08-18T08:00:56.797Z",
  },
  {
    id: 3,
    titre: "Formation : prendre la parole avec impact",
    description:
      "Une formation pratique pour gagner en confiance, structurer vos idées et faire entendre votre voix.",
    type: "PROGRAMME",
    organisation: "YMS Academy",
    lieu: "Antananarivo",
    dateLimite: "2026-11-08T20:59:59.000Z",
    lienCandidature: "/contact",
    image: team02,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:56.797Z",
    updatedAt: "2026-08-18T08:00:56.797Z",
  },
  {
    id: 4,
    titre: "Devenez bénévole sur nos événements",
    description:
      "Rejoignez une équipe engagée et contribuez à des événements utiles, ouverts et mémorables.",
    type: "VOLONTARIAT",
    organisation: "Youth Malagasy Service",
    lieu: "Madagascar",
    dateLimite: null,
    lienCandidature: "/contact",
    image: homeAboutBg,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:56.797Z",
    updatedAt: "2026-08-18T08:00:56.797Z",
  },
  {
    id: 5,
    titre: "Partenariat : construisons un projet ensemble",
    description:
      "Associations, entreprises et acteurs engagés : imaginons une collaboration utile pour la jeunesse malgache.",
    type: "PARTENARIAT",
    organisation: "Youth Malagasy Service",
    lieu: "Madagascar",
    dateLimite: null,
    lienCandidature: "/contact",
    image: partnerHandshake,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:57.257Z",
    updatedAt: "2026-08-18T08:00:57.257Z",
  },
  {
    id: 6,
    titre: "Bénévolat : équipe accueil & orientation",
    description:
      "Accueillez les participants et contribuez à une expérience fluide lors de nos grands rendez-vous.",
    type: "VOLONTARIAT",
    organisation: "Youth Malagasy Service",
    lieu: "Antananarivo",
    dateLimite: "2026-11-12T20:59:59.000Z",
    lienCandidature: "/contact",
    image: contactBg,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:57.716Z",
    updatedAt: "2026-08-18T08:00:57.716Z",
  },
  {
    id: 7,
    titre: "Stage : assistant·e production audiovisuelle",
    description:
      "Découvrez les coulisses d’un tournage et accompagnez notre équipe de la préparation au montage.",
    type: "STAGE",
    organisation: "Youth Malagasy Service",
    lieu: "Antananarivo",
    dateLimite: "2026-11-18T20:59:59.000Z",
    lienCandidature: "/contact",
    image: team05,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:57.716Z",
    updatedAt: "2026-08-18T08:00:57.716Z",
  },
  {
    id: 8,
    titre: "Bourse : parcours leadership jeunesse",
    description:
      "Un accompagnement pour les jeunes porteurs de projets qui souhaitent développer leur impact local.",
    type: "BOURSE",
    organisation: "YMS Academy",
    lieu: "Madagascar",
    dateLimite: "2026-12-20T20:59:59.000Z",
    lienCandidature: "/contact",
    image: team01,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:57.716Z",
    updatedAt: "2026-08-18T08:00:57.716Z",
  },
  {
    id: 9,
    titre: "Appel à talents : créateurs de contenu",
    description:
      "Proposez votre regard, votre voix et vos idées pour participer à de futures productions YMS.",
    type: "EMPLOI",
    organisation: "Youth Malagasy Service",
    lieu: "À distance · Madagascar",
    dateLimite: "2026-12-12T20:59:59.000Z",
    lienCandidature: "/contact",
    image: team04,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:57.716Z",
    updatedAt: "2026-08-18T08:00:57.716Z",
  },
  {
    id: 10,
    titre: "Formation : initiation à la photographie",
    description:
      "Apprenez à cadrer, raconter une histoire et maîtriser la lumière au cours d’un atelier pratique.",
    type: "PROGRAMME",
    organisation: "YMS Academy",
    lieu: "Antananarivo",
    dateLimite: "2026-12-05T20:59:59.000Z",
    lienCandidature: "/contact",
    image: team07,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:57.716Z",
    updatedAt: "2026-08-18T08:00:57.716Z",
  },
  {
    id: 11,
    titre: "Casting danse : scène YMS",
    description:
      "Nous recherchons des danseuses et danseurs énergiques pour nos prochaines créations scéniques.",
    type: "CONCOURS",
    organisation: "YMS Studio",
    lieu: "Antananarivo",
    dateLimite: "2026-11-25T20:59:59.000Z",
    lienCandidature: "/contact",
    image: partenaireHero,
    statut: "PUBLISHED",
    createdAt: "2026-08-18T08:00:57.716Z",
    updatedAt: "2026-08-18T08:00:57.716Z",
  },
];
