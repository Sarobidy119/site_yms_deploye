export type MediaType = "PHOTO" | "VIDEO_UPLOAD" | "VIDEO_YOUTUBE";

export interface Media {
  id: number;
  type: MediaType;
  url: string;
  taille: number | null;
  format: string | null;
  eventId: number | null;
  createdAt: string;
}

export const MEDIA_FILTERS: { value: MediaType | "ALL"; label: string }[] = [
  { value: "ALL", label: "Tous" },
  { value: "PHOTO", label: "Photos" },
  { value: "VIDEO_UPLOAD", label: "Vidéos" },
  { value: "VIDEO_YOUTUBE", label: "YouTube" },
];