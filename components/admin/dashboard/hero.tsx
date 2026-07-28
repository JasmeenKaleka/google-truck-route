import { LayoutGrid } from "lucide-react";


interface DashboardHeroProps {
  title: string;
  description: string;
}

export default function DashboardHero({
  title,
  description,
}: DashboardHeroProps) {
  return (
    <section className="mb-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        <div className="max-w-3xl">

          <span className="text-sm font-bold uppercase tracking-[0.25em] text-orange-500">
            Admin Dashboard
          </span>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 lg:text-5xl">
            {title}
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-500">
            {description}
          </p>

        </div>

       

      </div>

    </section>
  );
}