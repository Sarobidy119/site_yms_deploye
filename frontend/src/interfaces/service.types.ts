export interface Service {
  id: number;
  titre: string;
  type: string;
  description: string;
  description1: string | null;
  description2: string | null;
  description3: string | null;
  image: string | null;
  icone: string | null;
  ordre: number;
  statut: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceFormData {
  titre: string;
  type: string;
  description: string;
  description1: string | null;
  description2: string | null;
  description3: string | null;
  image: string | null;
  icone: string | null;
  ordre: number;
  statut: boolean;
}