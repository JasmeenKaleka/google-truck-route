import { Facebook, Instagram, MessageCircle, Music2, Youtube } from "lucide-react";
import Link from "next/link";
import { brand } from "@/lib/content";
import { Section } from "@/components/ui/section";

const platforms = [
  { name: "YouTube", href: brand.youtube, icon: Youtube, text: "Full trucking education videos and road commentary." },
  { name: "WhatsApp", href: brand.whatsapp, icon: MessageCircle, text: "Channel updates for drivers who prefer direct mobile feeds." },
  { name: "Instagram", href: brand.instagram, icon: Instagram, text: "Short clips, road moments, and creator updates." },
  { name: "TikTok", href: brand.tiktok, icon: Music2, text: "Fast trucking insights for mobile-first viewing." },
  { name: "Facebook", href: brand.facebook, icon: Facebook, text: "Community sharing and platform updates." }
];

export function SocialPlatforms() {
  return (
    <Section eyebrow="Social platforms" title="Follow the road from the platform you already use.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          return (
            <Link key={platform.name} href={platform.href} target="_blank" className="focus-ring rounded-[28px] border border-white/10 bg-[#152238]/[0.80] p-5 transition hover:-translate-y-1 hover:border-[#FF7A00]/45">
              <Icon size={26} className="text-[#FF7A00]" />
              <h3 className="mt-5 font-heading text-xl font-black text-white">{platform.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{platform.text}</p>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
