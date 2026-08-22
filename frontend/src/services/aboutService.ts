import { apiClient, apiUpload } from "@/config/apiClient";
import type { About, AboutFormData } from "@/interfaces/about.types";

export function fetchAbout(): Promise<About> {
  return apiClient<About>("/about");
}

export function fetchAdminAbout(): Promise<About> {
  return apiClient<About>("/admin/about");
}

export function updateAbout(data: AboutFormData): Promise<About> {
  return apiClient<About>("/admin/about", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function uploadAboutImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-image", formData);
  return media.url;
}
