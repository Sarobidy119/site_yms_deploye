import { apiClient, apiUpload } from "@/config/apiClient";
import type { Service, ServiceFormData } from "@/interfaces/service.types";

export function fetchServices(): Promise<Service[]> {
  return apiClient<Service[]>("/admin/services");
}

/** Services visibles sur la page publique (sans authentification). */
export function fetchPublicServices(): Promise<Service[]> {
  return apiClient<Service[]>("/services");
}

export function createService(data: ServiceFormData): Promise<Service> {
  return apiClient<Service>("/admin/services", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateService(id: number, data: ServiceFormData): Promise<Service> {
  return apiClient<Service>(`/admin/services/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteService(id: number): Promise<void> {
  return apiClient<void>(`/admin/services/${id}`, { method: "DELETE" });
}

/** Upload d'image → retourne l'URL WebP générée par le backend (Sharp). */
export async function uploadServiceImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-image", formData);
  return media.url;
}
