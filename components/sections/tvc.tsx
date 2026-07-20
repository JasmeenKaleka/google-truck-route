import { ExternalLink, Scale, ShieldAlert, Ticket, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

const tvcHelp = [
  { label: "Traffic Tickets", icon: Ticket },
  { label: "Violations", icon: ShieldAlert },
  { label: "CVOR related issues", icon: Truck },
  { label: "Legal assistance", icon: Scale }
];

export function TvcSection() {
  return (
    <Section
      eyebrow="TVC"
      title="Support for drivers facing tickets, violations, and CVOR pressure."
      intro="TVC helps truck drivers understand next steps when a road issue becomes stressful, expensive, or legally sensitive."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-center">
        <div className="rounded-[28px] border border-white/10 bg-[#101B2D]/[0.80] p-6 md:p-8">
          <p className="text-base leading-7 text-slate-300">
            Use this section to connect with dedicated TVC resources for traffic tickets, carrier violations, CVOR related issues, and legal assistance. Information is educational only and should be reviewed with qualified professionals.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact?topic=tvc" className="gap-2" data-analytics="cta" data-analytics-label="TVC contact">
              Request TVC Help
            </Button>
            <Button href={brand.tvcWebsite} target="_blank" variant="secondary" className="gap-2" data-analytics="external_link" data-analytics-label="TVC website">
              TVC Website <ExternalLink size={18} />
            </Button>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {tvcHelp.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-[24px] border border-white/10 bg-[#152238]/[0.80] p-5">
                <Icon size={24} className="text-[#FF7A00]" />
                <p className="mt-4 text-sm font-black text-white">{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
