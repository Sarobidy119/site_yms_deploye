export interface DashboardCounts {
  services: number;
  opportunities: number;
  formations: number;
  events: number;
  partners: number;
  photos: number;
  videos: number;
}

export interface DashboardRecentChange {
  type: string;
  titre: string;
  updatedAt: string;
}

export interface DashboardData {
  counts: DashboardCounts;
  recentChanges: DashboardRecentChange[];
}