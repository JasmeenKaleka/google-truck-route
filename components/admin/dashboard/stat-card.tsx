import { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  subtitle: string;
  color?: "orange" | "blue" | "green" | "purple";
}

const colorVariants = {
  orange: {
    icon: "bg-orange-100 text-orange-600",
    border: "hover:border-orange-300",
    glow: "hover:shadow-orange-100",
  },
  blue: {
    icon: "bg-blue-100 text-blue-600",
    border: "hover:border-blue-300",
    glow: "hover:shadow-blue-100",
  },
  green: {
    icon: "bg-emerald-100 text-emerald-600",
    border: "hover:border-emerald-300",
    glow: "hover:shadow-emerald-100",
  },
  purple: {
    icon: "bg-violet-100 text-violet-600",
    border: "hover:border-violet-300",
    glow: "hover:shadow-violet-100",
  },
};

export default function StatCard({
  icon,
  title,
  value,
  subtitle,
  color = "orange",
}: StatCardProps) {
  const variant = colorVariants[color];

  return (
    <div
      className={`group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${variant.border} ${variant.glow}`}
    >
      <div
        className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${variant.icon}`}
      >
        {icon}
      </div>

      <h3 className="text-lg font-semibold text-slate-700">
        {title}
      </h3>

      <p className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900">
        {value}
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {subtitle}
      </p>
    </div>
  );
}