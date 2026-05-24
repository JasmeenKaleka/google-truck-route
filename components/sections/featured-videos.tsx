import { VideoCard } from "@/components/video-card";
import { Section } from "@/components/ui/section";
import { videos } from "@/lib/content";

export function FeaturedVideos() {
  return (
    <Section eyebrow="Featured videos" title="A cleaner way to learn the business of the road." intro="Watch grounded explanations before making expensive trucking decisions.">
      <div className="grid gap-5 md:grid-cols-3">
        {videos.slice(0, 3).map((video, index) => (
          <VideoCard key={video.title} {...video} index={index} />
        ))}
      </div>
    </Section>
  );
}
