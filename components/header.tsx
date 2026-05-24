import { Menu, Youtube } from "lucide-react";
import Link from "next/link";
import { brand, navItems } from "@/lib/content";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#081120]/[0.78] px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <nav className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-4">
        <Link href="/" className="focus-ring flex min-h-12 items-center gap-3 rounded-full pr-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-[#FF7A00] text-[#081120] shadow-[0_0_35px_rgba(255,122,0,0.35)]">
            <Youtube size={20} strokeWidth={2.6} />
          </span>
          <span className="font-heading text-base font-black tracking-wide text-white">{brand.name}</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="focus-ring rounded-full px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.08] hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
        <div className="hidden sm:block">
          <Button href="/consultation" className="min-h-11 px-4">Book</Button>
        </div>
        <details className="group relative lg:hidden">
          <summary className="focus-ring flex size-12 cursor-pointer list-none items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-white">
            <Menu size={22} />
          </summary>
          <div className="absolute right-0 mt-3 w-64 rounded-[28px] border border-white/10 bg-[#101B2D]/[0.96] p-3 shadow-2xl backdrop-blur-xl">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-2xl px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/[0.08]">
                {item.label}
              </Link>
            ))}
          </div>
        </details>
      </nav>
    </header>
  );
}
