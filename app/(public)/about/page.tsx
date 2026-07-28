import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

const principles = [
  "Explain trucking decisions with numbers and context.",
  "Respect the pressure drivers face on the road.",
  "Keep advice practical for Canada and USA operations.",
  "Separate real risk from online trucking noise."
];

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <Section eyebrow="About" title="A trucking media brand built around practical truth." intro={`${brand.name} is a Canada-based YouTube platform for drivers, owner operators, and newcomers who want calm education before expensive decisions.`} className="pt-32">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="rounded-[32px] border border-white/10 bg-[#101B2D]/[0.80] p-6 md:p-8">
          <p className="text-lg leading-8 text-slate-300">
            The channel focuses on the working reality of modern trucking: income, equipment costs, dispatch pressure, freight cycles, cross-border planning, and the discipline needed to last in the industry.
          </p>
          <div className="mt-7 grid gap-4">
            {principles.map((item) => (
              <div key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#FF7A00]" size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] border border-white/10 shadow-[0_30px_110px_rgba(0,0,0,0.35)]">
          <Image src="/images/truck-hero.png" alt="Open Canadian trucking road at sunset" fill sizes="(min-width: 1024px) 44vw, 100vw" className="object-cover" />
        </div>
      </div>
    </Section>
  );
}
