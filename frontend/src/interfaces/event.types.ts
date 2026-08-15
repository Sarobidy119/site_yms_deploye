/**
 * Contrat de données pour un événement.
 * Utilisé par la partie publique et l'administration.
 */

export type EventStatus =
  | "DRAFT"
  | "UPCOMING"
  | "ONGOING"
  | "COMPLETED"
  | "CANCELLED";

export type StatutEvenement = "a-venir" | "passe";

export interface EventItem {
  id: number;

  // Informations principales
  nom?: string;
  titre: string;
  description: string;

  // Date et lieu
  date: string;
  heure: string | null;
  lieu: string | null;

  // Informations supplémentaires
  organisateur: string | null;
  categorie: string | null;
  nombrePlaces: number | null;

  // Médias
  image: string | null;
  video?: string | null;

  // Inscription
  lienInscription: string | null;

  // Publication / statut
  statut: EventStatus;
  publie: boolean;

  // Informations backend
  createdAt: string;
  updatedAt: string;
}

export interface EventFormData {
  titre: string;
  description: string;
  date: string;
  heure: string | null;
  lieu: string | null;
  organisateur: string | null;
  categorie: string | null;
  nombrePlaces: number | null;
  lienInscription: string | null;
  image: string | null;
  statut: EventStatus;
  publie: boolean;
}

export const EVENT_STATUSES: {
  value: EventStatus;
  label: string;
}[] = [
  { value: "DRAFT", label: "Brouillon" },
  { value: "UPCOMING", label: "À venir" },
  { value: "ONGOING", label: "En cours" },
  { value: "COMPLETED", label: "Terminé" },
  { value: "CANCELLED", label: "Annulé" },
];
