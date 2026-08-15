export type PartnerCategory = "ENTREPRISE" | "INSTITUTIONNEL" | "EDUCATIF";

export interface Partner {
  id: number;
  nom: string;
  categorie: PartnerCategory;
  description: string | null;
  logo: string | null;
  siteWeb: string | null;
  ordre: number;
  statut: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PartnerFormData {
  nom: string;
  categorie: PartnerCategory;
  description: string | null;
  logo: string | null;
  siteWeb: string | null;
  ordre: number;
  statut: boolean;
}

export const PARTNER_CATEGORIES: { value: PartnerCategory; label: string }[] = [
  { value: "ENTREPRISE", label: "Entreprise" },
  { value: "INSTITUTIONNEL", label: "Institutionnel" },
  { value: "EDUCATIF", label: "Éducatif" },
];