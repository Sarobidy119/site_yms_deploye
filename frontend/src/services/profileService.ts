import { apiClient } from "@/config/apiClient";
import type { AdminProfile, ProfileUpdateData } from "@/interfaces/profile.types";

export function fetchProfile(): Promise<AdminProfile> {
  return apiClient<AdminProfile>("/admin/profile");
}

export function updateProfile(data: ProfileUpdateData): Promise<AdminProfile> {
  return apiClient<AdminProfile>("/admin/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}