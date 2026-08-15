export type OpportunityType =
  | "EMPLOI"
  | "STAGE"
  | "VOLONTARIAT"
  | "CONCOURS"
  | "BOURSE"
  | "PROGRAMME";

export type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface Opportunity {
  id: number;
  titre: string;
  description: string;
  type: OpportunityType;
  organisation: string | null;
  lieu: string | null;
  dateLimite: string | null;
  lienCandidature: string | null;
  image: string | null;
  statut: ContentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OpportunityFormData {
  titre: string;
  description: string;
  type: OpportunityType;
  organisation: string | null;
  lieu: string | null;
  dateLimite: string | null;
  lienCandidature: string | null;
  image: string | null;
  statut: ContentStatus;
}

export const OPPORTUNITY_TYPES: { value: OpportunityType; label: string }[] = [
  { value: "EMPLOI", label: "Emploi" },
  { value: "STAGE", label: "Stage" },
  { value: "VOLONTARIAT", label: "Volontariat" },
  { value: "CONCOURS", label: "Concours" },
  { value: "BOURSE", label: "Bourse" },
  { value: "PROGRAMME", label: "Programme" },
];

export const CONTENT_STATUSES: { value: ContentStatus; label: string }[] = [
  { value: "DRAFT", label: "Brouillon" },
  { value: "PUBLISHED", label: "Publié" },
  { value: "ARCHIVED", label: "Archivé" },
];