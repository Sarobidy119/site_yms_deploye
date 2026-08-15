export interface BecomePartner {
  id: number;
  titre: string;
  description: string | null;
  boutonTexte: string | null;
  boutonLien: string | null;
  actif: boolean;
  updatedAt: string;
}

export interface BecomePartnerFormData {
  titre: string;
  description: string | null;
  boutonTexte: string | null;
  boutonLien: string | null;
  actif: boolean;
}