import Link from "next/link";
import {
  Plus,
  FileText,
  Video,
  FolderOpen,
  Users,
  HelpCircle,
} from "lucide-react";

const actions = [
  {
    title: "New Blog",
    description: "Create a new blog post",
    href: "/admin/blogs/new",
    icon: FileText,
  },
  {
    title: "Upload Video",
    description: "Add a new video",
    href: "/admin/videos/new",
    icon: Video,
  },
  {
    title: "Add Resource",
    description: "Upload a resource",
    href: "/admin/resources/new",
    icon: FolderOpen,
  },
  {
    title: "New FAQ",
    description: "Create a new frequently asked question",
    href: "/admin/faqs/new",
    icon: HelpCircle,
  },
];

export default function QuickActions() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Frequently used administrative tasks.
          </p>
        </div>

      </div>

      <div className="grid gap-4 sm:grid-cols-2">

        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-50 hover:shadow-lg"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 transition-transform duration-300 group-hover:scale-110">
                <Icon size={24} />
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                {action.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {action.description}
              </p>

              <div className="mt-5 flex items-center gap-2 font-semibold text-orange-600">
                <Plus size={16} />
                Create
              </div>
            </Link>
          );
        })}

      </div>

    </section>
  );
}