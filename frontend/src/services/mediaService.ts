import { apiClient } from "@/config/apiClient";
import type { Media, MediaType } from "@/interfaces/media.types";

export function fetchMedia(type?: MediaType): Promise<Media[]> {
  const query = type ? `?type=${type}` : "";
  return apiClient<Media[]>(`/admin/media${query}`);
}

export function deleteMedia(id: number): Promise<void> {
  return apiClient<void>(`/admin/media/${id}`, { method: "DELETE" });
}