"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  BarChart3,
  Users,
  FileText,
  Video,
} from "lucide-react";

const data = [
  { month: "Jan", visitors: 0, blogs: 0, videos: 0 },
  { month: "Feb", visitors: 0, blogs: 0, videos: 0 },
  { month: "Mar", visitors: 0, blogs: 0, videos: 0 },
  { month: "Apr", visitors: 0, blogs: 0, videos: 0 },
  { month: "May", visitors: 0, blogs: 0, videos: 0 },
  { month: "Jun", visitors: 0, blogs: 0, videos: 0 },
];

const chartColors = {
  visitors: "#f97316",
  blogs: "#3b82f6",
  videos: "#10b981",
};

const hasData = data.some(
  (item) => item.visitors || item.blogs || item.videos
);

export default function AnalyticsChart() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Header */}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Analytics Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Monitor visitors, blogs and videos.
          </p>
        </div>

        <select className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 outline-none transition focus:border-orange-500">
          <option>7 Days</option>
          <option>30 Days</option>
          <option>90 Days</option>
          <option>6 Months</option>
          <option>1 Year</option>
          <option>All Time</option>
        </select>

      </div>

      {/* KPI Cards */}

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <KPI
          icon={<Users size={20} />}
          color="bg-orange-100 text-orange-600"
          label="Visitors"
          value="0"
        />

        <KPI
          icon={<FileText size={20} />}
          color="bg-blue-100 text-blue-600"
          label="Blogs"
          value="0"
        />

        <KPI
          icon={<Video size={20} />}
          color="bg-emerald-100 text-emerald-600"
          label="Videos"
          value="0"
        />

      </div>

      {/* Chart */}

      <div className="relative mt-8 h-[520px]">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>

            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="visitors"
              stroke={chartColors.visitors}
              fill={chartColors.visitors}
              fillOpacity={0.20}
            />

            <Area
              type="monotone"
              dataKey="blogs"
              stroke={chartColors.blogs}
              fill={chartColors.blogs}
              fillOpacity={0.15}
            />

            <Area
              type="monotone"
              dataKey="videos"
              stroke={chartColors.videos}
              fill={chartColors.videos}
              fillOpacity={0.15}
            />

          </AreaChart>

        </ResponsiveContainer>

        {!hasData && (

          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 backdrop-blur-[2px]">

            <div className="rounded-full bg-slate-100 p-6">

              <BarChart3
                size={42}
                className="text-slate-400"
              />

            </div>

            <h3 className="mt-6 text-2xl font-bold text-slate-800">
              No analytics available
            </h3>

            <p className="mt-3 max-w-md text-center text-slate-500">
              Analytics will automatically appear once visitors,
              blogs and videos begin generating activity.
            </p>

          </div>

        )}

      </div>

    </section>
  );
}

function KPI({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-orange-300 hover:bg-white">

      <div className={`mb-4 inline-flex rounded-xl p-3 ${color}`}>
        {icon}
      </div>

      <p className="text-sm font-medium text-slate-500">
        {label}
      </p>

      <h3 className="mt-2 text-3xl font-bold text-slate-900">
        {value}
      </h3>

    </div>
  );
}