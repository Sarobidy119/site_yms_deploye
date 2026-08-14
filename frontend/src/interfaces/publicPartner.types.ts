export interface PublicPartner {
  id: number;
  nom: string;
  categorie: "ENTREPRISE" | "INSTITUTIONNEL" | "EDUCATIF";
  description: string | null;
  logo: string | null;
  siteWeb: string | null;
}

export interface GroupedPartners {
  tous: PublicPartner[];
  entreprise: PublicPartner[];
  institutionnel: PublicPartner[];
  educatif: PublicPartner[];
}

export interface PublicBecomePartner {
  titre: string;
  description: string | null;
  boutonTexte: string | null;
  boutonLien: string | null;
}