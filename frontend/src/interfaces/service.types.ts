export type PoleIconName = "mode" | "event" | "production" | "formation";

export interface ServiceItem {
  id: string;
  label: string;
  description?: string;
  image?: string;
}

export interface ServicePole {
  id: string;
  title: string;
  description: string;
  icon: PoleIconName;
  services: ServiceItem[];
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

/**
 * Service provenant du backend.
 */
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

/**
 * Données utilisées pour créer/modifier un service.
 */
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