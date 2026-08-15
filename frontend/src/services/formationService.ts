import { apiClient, apiUpload } from "@/config/apiClient";
import type { Formation, FormationFormData } from "@/interfaces/formation.types";

export function fetchFormations(): Promise<Formation[]> {
  return apiClient<Formation[]>("/admin/formations");
}

export function fetchPublicFormations(): Promise<Formation[]> {
  return apiClient<Formation[]>("/formations");
}

export function createFormation(data: FormationFormData): Promise<Formation> {
  return apiClient<Formation>("/admin/formations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateFormation(id: number, data: FormationFormData): Promise<Formation> {
  return apiClient<Formation>(`/admin/formations/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteFormation(id: number): Promise<void> {
  return apiClient<void>(`/admin/formations/${id}`, { method: "DELETE" });
}

export async function uploadFormationImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-image", formData);
  return media.url;
}

/** Upload d'une vidéo (compressée en MP4/H.264 par FFmpeg côté backend). */
export async function uploadFormationVideo(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("video", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-video", formData);
  return media.url;
}

/** Enregistre une URL YouTube (validée côté backend, jamais téléchargée). */
export async function addFormationYoutubeVideo(url: string): Promise<string> {
  const media = await apiClient<{ url: string }>("/admin/media/add-youtube", {
    method: "POST",
    body: JSON.stringify({ url }),
  });
  return media.url;
}
