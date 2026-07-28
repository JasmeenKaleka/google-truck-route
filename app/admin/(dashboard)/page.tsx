import {
  FileText,
  Video,
  FolderOpen,
} from "lucide-react";

import DashboardHero from "@/components/admin/dashboard/hero";
import StatCard from "@/components/admin/dashboard/stat-card";
import QuickActions from "@/components/admin/dashboard/quick-actions";
import AnalyticsChart from "@/components/admin/dashboard/analytics-chart";
import WebsiteHealth from "@/components/admin/dashboard/website-health";
import LatestContent from "@/components/admin/dashboard/latest-content";
import RecentActivity from "@/components/admin/dashboard/recent-activity";
import { HelpCircle } from "lucide-react";

import { getDashboardData } from "@/lib/dashboard/get-dashboard-data";

export default async function AdminDashboard() {
  const dashboard = await getDashboardData();

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Hero */}
        <DashboardHero
          title="Dashboard"
          description="Welcome back. Manage blogs, videos, resources, FAQs, website settings, and analytics from one centralized platform."
        />

        {/* Statistics */}
        <section className="mt-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              icon={<FileText size={24} />}
              title="Blogs"
              value={String(dashboard.stats.blogs)}
              subtitle="Published Blogs"
              color="orange"
            />

            <StatCard
              icon={<Video size={24} />}
              title="Videos"
              value={String(dashboard.stats.videos)}
              subtitle="Published Videos"
              color="blue"
            />

            <StatCard
              icon={<FolderOpen size={24} />}
              title="Resources"
              value={String(dashboard.stats.resources)}
              subtitle="Uploaded Resources"
              color="green"
            />

            <StatCard
  icon={<HelpCircle size={24} />}
  title="FAQs"
  value={String(dashboard.stats.faqs)}
  subtitle="Total FAQs"
  color="purple"
/>

          </div>
        </section>

        {/* Quick Actions */}
        <section className="mt-8">
          <QuickActions />
        </section>

        {/* Analytics + Website Health */}
        <section className="mt-8 grid grid-cols-1 items-stretch gap-6 xl:grid-cols-3">

          <div className="xl:col-span-2">
            <AnalyticsChart />
            {/* Later:
            <AnalyticsChart data={dashboard.analytics} />
            */}
          </div>

          <WebsiteHealth />

        </section>

        {/* Latest Content + Recent Activity */}
        <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

          {/* Uncomment these when the components accept props */}

          {/*
          <LatestContent
            items={dashboard.latestContent}
          />

          <RecentActivity
            activities={dashboard.recentActivity}
          />
          */}

          <LatestContent />

          <RecentActivity />

        </section>

      </div>
    </main>
  );
}