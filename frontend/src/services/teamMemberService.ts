import { apiClient, apiUpload } from "@/config/apiClient";
import type { TeamMember, TeamMemberFormData } from "@/interfaces/teamMember.types";

export function fetchTeamMembers(): Promise<TeamMember[]> {
  return apiClient<TeamMember[]>("/admin/team");
}

export function createTeamMember(data: TeamMemberFormData): Promise<TeamMember> {
  return apiClient<TeamMember>("/admin/team", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateTeamMember(id: number, data: TeamMemberFormData): Promise<TeamMember> {
  return apiClient<TeamMember>(`/admin/team/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteTeamMember(id: number): Promise<void> {
  return apiClient<void>(`/admin/team/${id}`, { method: "DELETE" });
}

export async function uploadTeamMemberPhoto(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const media = await apiUpload<{ url: string }>("/admin/media/upload-image", formData);
  return media.url;
}