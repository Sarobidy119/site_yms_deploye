import type { ServicePole, ProcessStep, ValueItem } from "@/interfaces/service.types";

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
      { id: "agence-mannequinat", label: "Agence de mannequinat", description: "Nous révélons les profils qui incarnent votre marque. Du repérage au casting final, notre agence sélectionne et prépare des mannequins adaptés à l’univers de votre campagne.", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85" },
      { id: "modele-photo", label: "Modèle photo", description: "Des modèles expressifs et professionnels pour vos éditoriaux, catalogues, lookbooks et campagnes digitales. Chaque profil est choisi pour donner une image forte à votre projet.", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85" },
      { id: "acteur-actrice", label: "Acteur / Actrice", description: "Trouvez le visage et l’énergie justes pour vos films, publicités et contenus de marque. Notre accompagnement facilite le casting, les répétitions et le bon déroulement du tournage.", image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85" },
      { id: "hote-hotesse", label: "Hôte / Hôtesse événementiel", description: "Une équipe élégante, accueillante et formée pour représenter votre événement. Accueil des invités, orientation, animation et attention aux détails : votre public est entre de bonnes mains.", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85" },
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
    id: "professionnalisme",
    title: "Professionnalisme",
    description: "Un service irréprochable à chaque étape de votre projet.",
    icon: "🏆",
  },
  {
    id: "creativite",
    title: "Créativité",
    description: "Des idées fraîches et originales pour vous démarquer.",
    icon: "✨",
  },
  {
    id: "elegance",
    title: "Élégance",
    description: "Un sens du détail et du raffinement dans chaque prestation.",
    icon: "💎",
  },
  {
    id: "equipe-dynamique",
    title: "Équipe dynamique",
    description: "Une équipe jeune, passionnée et toujours disponible pour vous.",
    icon: "🌟",
  },
  {
    id: "accompagnement",
    title: "Accompagnement personnalisé",
    description: "Chaque client est unique — nous adaptons chaque prestation à vos besoins.",
    icon: "🤝",
  },
];
