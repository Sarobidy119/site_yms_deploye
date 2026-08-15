import { apiClient, apiUpload } from "@/config/apiClient";
import type { Partner, PartnerFormData } from "@/interfaces/partner.types";

export function fetchPartners(): Promise<Partner[]> {
  return apiClient<Partner[]>("/admin/partners");
}

export function createPartner(data: PartnerFormData): Promise<Partner> {
  return apiClient<Partner>("/admin/partners", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updatePartner(id: number, data: PartnerFormData): Promise<Partner> {
  return apiClient<Partner>(`/admin/partners/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deletePartner(id: number): Promise<void> {
  return apiClient<void>(`/admin/partners/${id}`, { method: "DELETE" });
}

export async function uploadPartnerLogo(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-image", formData);
  return media.url;
}