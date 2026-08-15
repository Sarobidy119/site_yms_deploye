import { apiClient } from "@/config/apiClient";
import type { DashboardData } from "@/interfaces/dashboard.types";

export function fetchDashboard(): Promise<DashboardData> {
  return apiClient<DashboardData>("/admin/dashboard");
}