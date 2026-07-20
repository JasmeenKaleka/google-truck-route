import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

export function WhatsappUpdates() {
  return (
    <Section
      eyebrow="WhatsApp"
      title="Daily Updates, Industry News & Weather Alerts"
      intro="Connect to the WhatsApp channel for practical trucking updates in a format that is easy to check from the road."
    >
      <div className="rounded-[28px] border border-white/10 bg-[#101B2D]/[0.80] p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <p className="max-w-3xl text-base leading-7 text-slate-300">
            Get direct mobile updates about trucking news, road conditions, weather awareness, and channel announcements.
          </p>
          <Button href={brand.whatsapp} target="_blank" className="gap-2" data-analytics="whatsapp_click" data-analytics-label="WhatsApp updates">
            Connect on WhatsApp <MessageCircle size={18} />
          </Button>
        </div>
      </div>
    </Section>
  );
}
