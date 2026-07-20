import { FeaturedVideos } from "@/components/sections/featured-videos";
import { Hero } from "@/components/sections/hero";
import { SocialPlatforms } from "@/components/sections/social-platforms";
import { SupportUsSection } from "@/components/sections/support-us";
import { Testimonials } from "@/components/sections/testimonials";
import { TopicGrid } from "@/components/sections/topic-grid";
import { ConsultationCta } from "@/components/sections/cta";
import { TvcSection } from "@/components/sections/tvc";
import { WhatsappUpdates } from "@/components/sections/whatsapp-updates";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="road-line px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[88rem] gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#FF7A00]">Brand introduction</p>
            <h2 className="font-heading text-3xl font-black leading-tight text-white sm:text-5xl">A creator platform for real trucking decisions.</h2>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-[#101B2D]/[0.78] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur md:p-8">
            <p className="text-lg leading-8 text-slate-300">
              {brand.name} shares calm, practical trucking education for people who want the numbers, tradeoffs, and road realities before making career or business moves.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="/about" variant="secondary">Learn About the Channel</Button>
              <Button href="/videos">Explore Videos</Button>
            </div>
          </div>
        </div>
      </section>
      <FeaturedVideos />
      <TopicGrid />
      <TvcSection />
      <ConsultationCta />
      <WhatsappUpdates />
      <SupportUsSection />
      <Testimonials />
      <SocialPlatforms />
    </>
  );
}
