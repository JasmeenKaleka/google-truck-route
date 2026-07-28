"use client";

import { Bell, Menu } from "lucide-react";

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({
  onMenuClick,
}: TopbarProps) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">

      {/* Left */}
      <div className="flex items-center gap-4">

        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 transition hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5 text-slate-700" />
        </button>

        {/* Title */}
        <div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Dashboard
          </h1>

          <p className="hidden text-sm text-slate-500 sm:block">
            Administrator Panel
          </p>
        </div>

      </div>

      {/* Right */}
      <div className="flex items-center gap-3 sm:gap-6">

        {/* Notification */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-orange-500 hover:text-white"
        >
          <Bell className="h-5 w-5" />
        </button>

        {/* User Info (Hidden on Mobile) */}
        <div className="hidden text-right lg:block">

          <p className="font-semibold text-slate-900">
            Super Administrator
          </p>

          <p className="text-sm text-slate-500">
            truckingcode@outlook.com
          </p>

        </div>

        {/* Avatar */}
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 font-bold text-white shadow-md">
          A
        </div>

      </div>

    </header>
  );
}