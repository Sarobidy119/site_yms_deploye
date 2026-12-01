import eventPrescolaire from "@/assets/event-prescolaire.webp";
import eventCollege from "@/assets/event-college.webp";
import eventLycee from "@/assets/event-lycee.webp";

export interface EventCategoryDetail {
  id: "prescolaire" | "secondaire-college" | "lycee";
  badge: string;
  titre: string;
  titresDecernes: string;
  publicCible: string;
  resume: string;
  descriptionComplete: string;
  criteres: string[];
  epreuves: string[];
  image: string;
}

export interface EventPhaseItem {
  numero: string;
  periode: string;
  titre: string;
  description: string;
  evenementPhare?: string;
}

export interface CalendarScheduleItem {
  periode: string;
  activite: string;
  highlight?: boolean;
}

export const MAIN_EVENT_INFO = {
  edition: "1ère Édition – 2027",
  titre: "Miss & Mister Inter-Établissements Fianarantsoa",
  soustitre: "Un événement éducatif, culturel, artistique et citoyen",
  slogan: "« Révéler les talents, développer la confiance et valoriser la jeunesse. »",
  periode: "Décembre 2026 à Mars 2027",
  lieu: "Fianarantsoa – Madagascar",
  organisateur: "Youth Malagasy Service (YMS)",
  presentation:
    "Youth Malagasy Service (YMS) a le plaisir de présenter la première édition de MISS & MISTER INTER-ÉTABLISSEMENTS FIANARANTSOA 2027, un grand projet réunissant plusieurs établissements scolaires de la ville de Fianarantsoa autour d’une compétition éducative, culturelle, artistique et de développement personnel.",
  descriptionDetaillee:
    "Ce projet vise à rassembler des élèves issus de différents établissements afin de leur offrir une plateforme d’expression, d’apprentissage, de valorisation des talents et de développement de la confiance en soi. Le projet se déroulera de décembre 2026 à mars 2027, avec des formations hebdomadaires et trois grands événements officiels.",
  valeurs: [
    "La confiance en soi et l’estime personnelle",
    "Le respect, la discipline et le savoir-vivre",
    "La culture générale et l’expression orale",
    "Le leadership, la créativité et le talent",
    "L’esprit d’équipe, la solidarité et le fair-play",
  ],
  pointsCles: [
    {
      label: "Décembre 2026 – Mars 2027",
      detail: "Formations chaque samedi + 3 grands événements officiels",
    },
    {
      label: "6 candidats max. / catégorie",
      detail: "Jusqu’à 18 représentants par établissement partenaire (3 niveaux)",
    },
    {
      label: "Protection des mineurs",
      detail: "Accord de l’établissement & autorisation parentale écrite obligatoires",
    },
  ],
};

export const EVENT_CATEGORIES: EventCategoryDetail[] = [
  {
    id: "prescolaire",
    badge: "Catégorie 01 · Préscolaire",
    titre: "Préscolaire — Mini Ambassadeur & Mini Ambassadrice",
    titresDecernes: "Mini Ambassadeur · Mini Ambassadrice",
    publicCible: "Enfants du cycle Préscolaire des établissements de Fianarantsoa",
    resume:
      "Développer l’expression, la créativité et la confiance dans un cadre ludique et bienveillant adapté à l’âge des tout-petits.",
    descriptionComplete:
      "La catégorie Préscolaire met à l’honneur les plus jeunes élèves pour les titres de Mini Ambassadeur et Mini Ambassadrice. Dans un cadre ludique, sécurisé et adapté à leur âge (horaires, prises de vue et encadrement spécifiques), les enfants s’éveillent à l’expression orale, à la créativité artistique et à l’aisance devant un public.",
    criteres: [
      "Être élève au sein d’un établissement scolaire partenaire à Fianarantsoa",
      "Bénéficier de l’accord de l’établissement",
      "Autorisation écrite obligatoire des parents ou représentants légaux",
    ],
    epreuves: [
      "Présentation ludique et adaptée à l’âge",
      "Défilé de présentation et animations culturelles",
      "Expression créative et artistique encadrée",
    ],
    image: eventPrescolaire,
  },
  {
    id: "secondaire-college",
    badge: "Catégorie 02 · Secondaire – Collège",
    titre: "Secondaire – Collège — Miss & Mister Collège",
    titresDecernes: "Miss Collège · Mister Collège",
    publicCible: "Collégiennes et collégiens des établissements de Fianarantsoa",
    resume:
      "Valoriser la personnalité, la communication, le talent et le comportement citoyen des élèves du Secondaire – Collège.",
    descriptionComplete:
      "La catégorie Secondaire – Collège décerne les titres de Miss Collège et Mister Collège. Les candidats suivent les formations hebdomadaires du samedi (prise de parole, posture scénique, savoir-vivre, culture générale et créativité) afin de préparer le Rassemblement Général, la Demi-Finale et la Grande Finale.",
    criteres: [
      "Maximum 6 candidats par établissement dans cette catégorie",
      "Accord officiel de l’établissement scolaire",
      "Autorisation écrite des parents ou représentants légaux pour les mineurs",
    ],
    epreuves: [
      "Présentation individuelle et expression orale",
      "Défilé de présentation et posture scénique",
      "Culture générale, talent et comportement citoyen",
    ],
    image: eventCollege,
  },
  {
    id: "lycee",
    badge: "Catégorie 03 · Lycée",
    titre: "Lycée — Miss & Mister Lycée",
    titresDecernes: "Miss Lycée · Mister Lycée",
    publicCible: "Lycéennes et lycéens des établissements de Fianarantsoa",
    resume:
      "Mettre en valeur le leadership, l’éloquence, la responsabilité et la créativité des futurs ambassadeurs des lycées.",
    descriptionComplete:
      "La catégorie Lycée couronne Miss Lycée et Mister Lycée. Véritable tremplin de leadership et d’éloquence, elle invite les lycéennes et lycéens à représenter leur établissement à travers des épreuves exigeantes d’expression orale, de culture générale, de talent et de questions-réponses devant le jury.",
    criteres: [
      "Maximum 6 candidats par établissement dans cette catégorie",
      "Accord de l’établissement et autorisation parentale pour les mineurs",
      "Qualification finale : max. 1 Miss et 1 Mister par catégorie et par établissement",
    ],
    epreuves: [
      "Épreuves d’éloquence et culture générale",
      "Défilés officiels et présentation des talents",
      "Questions-réponses devant le jury et cérémonial de couronnement",
    ],
    image: eventLycee,
  },
];

export const EVENT_PHASES: EventPhaseItem[] = [
  {
    numero: "Phase 1",
    periode: "Décembre 2026",
    titre: "Sélection dans les établissements",
    description:
      "Descentes de l’équipe YMS dans les établissements scolaires : présentation du projet, castings, constitution des listes, autorisations parentales et confirmation avant Noël 2026.",
  },
  {
    numero: "Phase 2",
    periode: "Janvier 2027",
    titre: "Formations & Rassemblement Général",
    description:
      "Formations chaque samedi dès le 02 janvier (confiance en soi, prise de parole, posture scénique, savoir-vivre, leadership, créativité).",
    evenementPhare: "Grand Événement N°1 : Samedi 30 janvier 2027",
  },
  {
    numero: "Phase 3",
    periode: "Février 2027",
    titre: "Formations & Demi-Finale",
    description:
      "Poursuite des formations chaque samedi et évaluation sur l’expression orale, la culture générale, le talent et le comportement (max. 1 Miss & 1 Mister qualifiés par catégorie et établissement).",
    evenementPhare: "Grand Événement N°2 : Samedi 27 février 2027",
  },
  {
    numero: "Phase 4",
    periode: "Mars 2027",
    titre: "Préparation finale & Grande Finale",
    description:
      "Coaching des finalistes et répétitions générales chaque samedi de mars jusqu’au couronnement, remise des prix et cérémonie de clôture.",
    evenementPhare: "Grand Événement N°3 : Samedi 27 mars 2027",
  },
];

export const EVENT_CALENDAR: CalendarScheduleItem[] = [
  { periode: "Décembre 2026", activite: "Sélections et castings dans les établissements" },
  { periode: "Avant Noël 2026", activite: "Confirmation des représentants de chaque établissement" },
  { periode: "Samedi 02 janvier 2027", activite: "Début des formations hebdomadaires" },
  { periode: "Chaque samedi de janvier", activite: "Formations et préparation des candidats" },
  {
    periode: "Samedi 30 janvier 2027",
    activite: "Grand événement N°1 : Rassemblement général",
    highlight: true,
  },
  { periode: "Chaque samedi de février", activite: "Formations et préparation à la demi-finale" },
  {
    periode: "Samedi 27 février 2027",
    activite: "Grand événement N°2 : Demi-finale",
    highlight: true,
  },
  { periode: "Chaque samedi de mars", activite: "Coaching des finalistes et répétitions" },
  {
    periode: "Samedi 27 mars 2027",
    activite: "Grand événement N°3 : Grande Finale",
    highlight: true,
  },
];
