"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Video,
  FolderOpen,
  HelpCircle,
  Megaphone,
  Mail,
  CalendarDays,
  Link2,
  Settings,
  ShieldCheck,
  LogOut,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },

  {
    title: "Blogs",
    href: "/admin/blogs",
    icon: FileText,
  },
  {
    title: "Videos",
    href: "/admin/videos",
    icon: Video,
  },
  {
    title: "Resources",
    href: "/admin/resources",
    icon: FolderOpen,
  },
  {
    title: "FAQs",
    href: "/admin/faq",
    icon: HelpCircle,
  },
  {
    title: "Announcements",
    href: "/admin/announcements",
    icon: Megaphone,
  },

  {
    title: "Contact Messages",
    href: "/admin/contact-messages",
    icon: Mail,
  },
  {
    title: "Consultations",
    href: "/admin/consultations",
    icon: CalendarDays,
  },
  {
    title: "Affiliate Links",
    href: "/admin/affiliate-links",
    icon: Link2,
  },

  {
    title: "Website Settings",
    href: "/admin/settings",
    icon: Settings,
  },
  {
    title: "Audit Logs",
    href: "/admin/audit-logs",
    icon: ShieldCheck,
  },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({
  mobileOpen = false,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
  className={`
    fixed left-0 top-0 z-50
    h-screen w-72
    overflow-hidden
    text-white
    transform transition-transform duration-300

    ${
      mobileOpen
        ? "translate-x-0"
        : "-translate-x-full"
    }

    lg:relative
    lg:translate-x-0
    lg:flex-shrink-0
  `}
>
  {/* Background */}
  <div className="absolute inset-0 bg-[url('/images/admin-login-bg.png')] bg-cover bg-center" />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-slate-950/85" />

  {/* Content */}
  <div className="relative z-10 flex h-full flex-col">

    {/* Header */}
    <div className="flex-shrink-0 border-b border-white/10 p-8">
      <img
        src="/logos/logo.png"
        alt="Logo"
        className="mb-5 h-16 w-16 rounded-2xl bg-orange-500 p-4 shadow-xl"
      />

      <h2 className="text-3xl font-bold">
        Admin Portal
      </h2>

      <p className="mt-2 text-slate-300">
        Google Truck Route
      </p>
    </div>

    {/* Scrollable Navigation */}
    <nav className="flex-1 overflow-y-auto px-5 py-5">
      <div className="space-y-2 pb-6">
        {menu.map((item) => {
          const Icon = item.icon;

          const active =
            pathname === item.href ||
            pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-4 rounded-2xl px-5 py-4 text-lg font-medium transition-all ${
                active
                  ? "bg-orange-500 text-white shadow-lg"
                  : "text-slate-200 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={22} />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </div>
    </nav>

    {/* Fixed Logout */}
    <div className="flex-shrink-0 border-t border-white/10 p-5">
      <button className="flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-lg font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">
        <LogOut size={22} />
        Logout
      </button>
    </div>

  </div>
</aside>
    </>
  );
}