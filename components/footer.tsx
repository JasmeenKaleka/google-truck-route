import { Facebook, Instagram, Mail, Music2, Youtube } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import { brand, navItems } from "@/lib/content";

const socials = [
  { href: brand.youtube, label: "YouTube", icon: Youtube },
  { href: brand.instagram, label: "Instagram", icon: Instagram },
  { href: brand.tiktok, label: "TikTok", icon: Music2 },
  { href: brand.facebook, label: "Facebook", icon: Facebook },
  { href: `mailto:${brand.email}`, label: "Email", icon: Mail }
];

const legalLinks = [
  { href: "/support", label: "Support" },
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookie-policy", label: "Cookies" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/dmca", label: "DMCA" }
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[88rem] gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="font-heading text-2xl font-black text-white">{brand.name}</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
            Real trucking education for drivers, owner operators, and newcomers across Canada and the USA.
          </p>
          <NewsletterForm />
          <div className="mt-6 flex flex-wrap gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  data-analytics={social.href.startsWith("http") ? "external_link" : undefined}
                  data-analytics-label={social.label}
                  className="focus-ring flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-slate-200 transition hover:border-[#FF7A00]/50 hover:text-white"
                >
                  <Icon size={20} />
                  <span className="sr-only">{social.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {navItems.concat(legalLinks).map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-2 text-slate-400 transition hover:bg-white/[0.08] hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-[88rem] text-xs text-slate-500">(c) 2026 Google Truck Route. Built for a production-ready Next.js deployment.</p>
    </footer>
  );
}
