import { getDashboardStats } from "./get-dashboard-stats";
import { getLatestContent } from "./get-latest-content";
import { getRecentActivity } from "./get-recent-activity";

export async function getDashboardData() {
  const [stats, latestContent, recentActivity] = await Promise.all([
    getDashboardStats(),
    getLatestContent(),
    getRecentActivity(),
  ]);

  return {
    stats,
    latestContent,
    recentActivity,
  };
}