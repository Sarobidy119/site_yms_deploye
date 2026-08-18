export interface AdminProfile {
  id: number;
  email: string;
  nom: string | null;
  createdAt: string;
}

export interface ProfileUpdateData {
  email?: string;
  nom?: string;
  currentPassword: string;
  newPassword?: string;
}