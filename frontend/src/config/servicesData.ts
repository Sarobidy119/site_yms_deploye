import type { ServicePole, ProcessStep, ValueItem } from "@/interfaces/services.types";

/**
 * Les 14 services YMS regroupés en 4 pôles.
 * Modifiez ce fichier pour ajouter / retirer un service ou un pôle —
 * la page Services se met à jour automatiquement.
 */
export const SERVICE_POLES: ServicePole[] = [
  {
    id: "mode-casting",
    title: "Mode & Casting",
    description:
      "Repérage de talents, shootings et castings pour vos campagnes, films ou événements.",
    icon: "mode",
    services: [
      { id: "agence-mannequinat", label: "Agence de mannequinat" },
      { id: "modele-photo", label: "Modèle photo" },
      { id: "acteur-actrice", label: "Acteur / Actrice" },
      { id: "hote-hotesse", label: "Hôte / Hôtesse événementiel" },
    ],
  },
  {
    id: "evenementiel-animation",
    title: "Événementiel & Animation",
    description: "De la conception à l'animation, on donne vie à vos événements.",
    icon: "event",
    services: [
      { id: "organisation-evenementiel", label: "Organisation événementiel" },
      { id: "cours-de-danse", label: "Cours de danse" },
    ],
  },
  {
    id: "creation-production",
    title: "Création & Production audiovisuelle",
    description:
      "Contenu, image et son : tout ce qu'il faut pour exister en ligne et à l'écran.",
    icon: "production",
    services: [
      { id: "creation-de-contenu", label: "Création de contenu" },
      { id: "photographie", label: "Photographie" },
      { id: "videographie", label: "Vidéographie" },
      { id: "montage-video", label: "Montage vidéo" },
      { id: "voix-off", label: "Voix-off" },
      { id: "graphisme", label: "Graphisme" },
      { id: "community-manager", label: "Community manager" },
    ],
  },
  {
    id: "formation",
    title: "Formation",
    description: "Transmettre nos compétences à la nouvelle génération.",
    icon: "formation",
    services: [{ id: "formation", label: "Formation" }],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "brief",
    number: "01",
    title: "Brief",
    description: "On échange sur votre projet, vos objectifs, votre budget.",
  },
  {
    id: "proposition",
    number: "02",
    title: "Proposition",
    description: "Vous recevez une proposition claire : équipe, délais, coût.",
  },
  {
    id: "realisation",
    number: "03",
    title: "Réalisation",
    description: "Notre équipe prend en charge la production, du casting au tournage.",
  },
  {
    id: "livraison",
    number: "04",
    title: "Livraison & suivi",
    description: "Remise des livrables, avec un accompagnement si besoin d'ajustements.",
  },
];

export const WHY_US: ValueItem[] = [
  {
    id: "equipe",
    title: "Une équipe, tous les métiers",
    description:
      "Pas de sous-traitance à chaque étape : casting, tournage, montage, tout est géré en interne.",
  },
  {
    id: "ancres",
    title: "Ancrés à Madagascar",
    description: "Une équipe jeune et malgache, qui connaît le terrain et les codes locaux.",
  },
  {
    id: "atoz",
    title: "De A à Z",
    description: "Du premier brief à la livraison finale, un seul interlocuteur.",
  },
];