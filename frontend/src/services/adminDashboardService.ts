import { apiClient } from "@/config/apiClient";
import type { AdminDashboardData } from "@/interfaces/contactMessage.types";

export function fetchAdminDashboard(): Promise<AdminDashboardData> {
  return apiClient<AdminDashboardData>("/admin/dashboard");
}
