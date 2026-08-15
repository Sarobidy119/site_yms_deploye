/** Modèle utilisé par le catalogue public des formations. */
export type NiveauFormation = "Débutant" | "Intermédiaire" | "Avancé" | "Tous niveaux";

export interface CatalogueFormation {
  id: string;
  titre: string;
  description: string;
  image: string;
  categorie: string;
  pointsForts?: string[];
  duree?: string;
  niveau?: NiveauFormation;
  formateur?: string;
  publiee: boolean;
  prochaineSession?: string;
  placesDisponibles?: number;
}

/** Modèles renvoyés et envoyés par l'API d'administration. */
export type VideoSource = "UPLOAD" | "YOUTUBE";
export type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface Formation {
  id: number;
  titre: string;
  description: string;
  formateur: string | null;
  date: string | null;
  duree: string | null;
  lieu: string | null;
  image: string | null;
  lienInscription: string | null;
  videoUrl: string | null;
  videoSource: VideoSource | null;
  statut: ContentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface FormationFormData {
  titre: string;
  description: string;
  formateur: string | null;
  date: string | null;
  duree: string | null;
  lieu: string | null;
  image: string | null;
  lienInscription: string | null;
  videoUrl: string | null;
  videoSource: VideoSource | null;
  statut: ContentStatus;
}

export const CONTENT_STATUSES: { value: ContentStatus; label: string }[] = [
  { value: "DRAFT", label: "Brouillon" },
  { value: "PUBLISHED", label: "Publié" },
  { value: "ARCHIVED", label: "Archivé" },
];
