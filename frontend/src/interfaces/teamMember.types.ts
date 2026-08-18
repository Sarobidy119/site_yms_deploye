export interface TeamMember {
  id: number;
  nom: string;
  prenom: string;
  poste: string;
  photo: string | null;
  linkedin: string | null;
  bio: string | null;
  ordre: number;
  statut: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMemberFormData {
  nom: string;
  prenom: string;
  poste: string;
  photo: string | null;
  linkedin: string | null;
  bio: string | null;
  ordre: number;
  statut: boolean;
}