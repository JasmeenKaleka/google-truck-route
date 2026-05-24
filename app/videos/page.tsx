import { VideoCard } from "@/components/video-card";
import { Section } from "@/components/ui/section";
import { videos } from "@/lib/content";

const categories = ["All", "Career Decisions", "Freight Economics", "Cross Border", "Industry Truths", "Newcomers", "Operations"];

export const metadata = {
  title: "Videos"
};

export default function VideosPage() {
  return (
    <Section eyebrow="Videos" title="Premium trucking education, organized for fast mobile browsing." intro="A YouTube-style library with clear categories, cinematic cards, and direct channel access." className="pt-32">
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <a key={category} href="#video-grid" className="focus-ring shrink-0 rounded-full border border-white/10 bg-white/[0.08] px-4 py-3 text-sm font-bold text-slate-200 transition hover:border-[#FF7A00]/45 hover:text-white">
            {category}
          </a>
        ))}
      </div>
      <div id="video-grid" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, index) => (
          <VideoCard key={video.title} {...video} index={index} />
        ))}
      </div>
    </Section>
  );
}
