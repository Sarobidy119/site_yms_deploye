import { apiClient, apiUpload } from "@/config/apiClient";
import type { Opportunity, OpportunityFormData } from "@/interfaces/opportunity.types";

export function fetchOpportunities(): Promise<Opportunity[]> {
  return apiClient<Opportunity[]>("/admin/opportunities");
}

/** Liste publique : le serveur ne retourne que les opportunités publiées. */
export function fetchPublicOpportunities(): Promise<Opportunity[]> {
  return apiClient<Opportunity[]>("/opportunities");
}

export function createOpportunity(data: OpportunityFormData): Promise<Opportunity> {
  return apiClient<Opportunity>("/admin/opportunities", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateOpportunity(id: number, data: OpportunityFormData): Promise<Opportunity> {
  return apiClient<Opportunity>(`/admin/opportunities/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteOpportunity(id: number): Promise<void> {
  return apiClient<void>(`/admin/opportunities/${id}`, { method: "DELETE" });
}

export async function uploadOpportunityImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-image", formData);
  return media.url;
}
