export type EventStatus = "DRAFT" | "UPCOMING" | "ONGOING" | "COMPLETED" | "CANCELLED";

export interface EventItem {
  id: number;
  titre: string;
  /** Alias historique conservé pour les composants publics existants. */
  nom?: string;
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
  createdAt: string;
  updatedAt: string;
}

/** Filtre d'affichage employé par la page publique des événements. */
export type StatutEvenement = "a-venir" | "passe";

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

export interface PublicEventItem {
  id: string;
  nom: string;
  description: string;
  date: string;
  heure: string;
  lieu: string;
  image: string;
  categorie: string;
  publie: boolean;
  video?: string;
  lienInscription?: string;
}

export type StatutEvenement = "a-venir" | "passe";

export const EVENT_STATUSES: { value: EventStatus; label: string }[] = [
  { value: "DRAFT", label: "Brouillon" },
  { value: "UPCOMING", label: "À venir" },
  { value: "ONGOING", label: "En cours" },
  { value: "COMPLETED", label: "Terminé" },
  { value: "CANCELLED", label: "Annulé" },
];
