import { Play } from "lucide-react";
import Link from "next/link";
import { brand } from "@/lib/content";

type VideoCardProps = {
  title: string;
  category: string;
  duration: string;
  summary: string;
  index: number;
};

export function VideoCard({ title, category, duration, summary, index }: VideoCardProps) {
  return (
    <Link
      href={brand.youtube}
      target="_blank"
      className="group focus-ring block overflow-hidden rounded-[28px] border border-white/10 bg-[#152238] shadow-[0_28px_80px_rgba(0,0,0,0.26)] transition duration-300 hover:-translate-y-1 hover:border-[#FF7A00]/45"
    >
      <div className="relative aspect-video overflow-hidden bg-[#101B2D]">
        <div className={`absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,122,0,0.44),transparent_28%),linear-gradient(135deg,rgba(15,23,42,0.3),rgba(8,17,32,0.92)),url('/images/truck-hero.png')] bg-cover ${index % 2 ? "bg-center" : "bg-bottom"}`} />
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">{category}</span>
          <span className="rounded-full bg-black/45 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">{duration}</span>
        </div>
        <span className="absolute left-4 top-4 flex size-12 items-center justify-center rounded-full bg-white text-[#081120] transition group-hover:scale-105">
          <Play size={18} fill="currentColor" />
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-heading text-xl font-black leading-snug text-white">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">{summary}</p>
      </div>
    </Link>
  );
}
