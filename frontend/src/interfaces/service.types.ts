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
