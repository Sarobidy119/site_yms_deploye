export type RegistrationStatus = "PENDING" | "REVIEWED" | "APPROVED" | "REJECTED";

export interface EventRegistrationItem {
  id: number;
  nom: string;
  sexe: string;
  adresse: string;
  telephone: string;
  typeTelephone: string;
  etablissement: string;
  niveauClasse: string;
  age: number;
  portraitUrl: string;
  statut: RegistrationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface EventRegistrationResponse {
  message: string;
  registration: EventRegistrationItem;
}

export const REGISTRATION_STATUS_LABELS: Record<RegistrationStatus, string> = {
  PENDING: "En attente",
  REVIEWED: "En analyse",
  APPROVED: "Validée",
  REJECTED: "Refusée",
};
