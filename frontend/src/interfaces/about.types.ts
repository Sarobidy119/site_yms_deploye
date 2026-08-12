export interface About {
  id: number;
  titre: string;
  description: string;
  mission: string | null;
  vision: string | null;
  valeurs: string | null;
  image: string | null;
  updatedAt: string;
}

export interface AboutFormData {
  titre: string;
  description: string;
  mission: string | null;
  vision: string | null;
  valeurs: string | null;
  image: string | null;
}