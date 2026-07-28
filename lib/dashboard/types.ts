export interface DashboardStats {
  blogs: number;
  videos: number;
  resources: number;
  faqs: number;
}

export interface DashboardData {
  stats: DashboardStats;
  latestContent: unknown[];
  recentActivity: unknown[];
}