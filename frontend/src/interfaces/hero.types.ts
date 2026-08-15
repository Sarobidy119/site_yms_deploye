export type HeroMediaType = "IMAGE" | "VIDEO_UPLOAD" | "VIDEO_YOUTUBE";

export interface Hero {
  id: number;
  titre: string;
  sousTitre: string | null;
  mediaType: HeroMediaType;
  mediaUrl: string | null;
  boutonTexte: string | null;
  boutonLien: string | null;
  actif: boolean;
  updatedAt: string;
}

export interface HeroFormData {
  titre: string;
  sousTitre: string | null;
  mediaType: HeroMediaType;
  mediaUrl: string | null;
  boutonTexte: string | null;
  boutonLien: string | null;
  actif: boolean;
}