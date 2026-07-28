import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

export const metadata = {
  title: "DMCA / Copyright Notice"
};

export default function DmcaPage() {
  return (
    <Section eyebrow="Copyright" title="DMCA / Copyright Notice" intro="Use this page for copyright concerns and takedown requests." className="pt-32">
      <div className="max-w-4xl rounded-[32px] border border-white/10 bg-[#101B2D]/[0.78] p-6 text-sm leading-7 text-slate-300 md:p-8">
        <p>If you believe content on Google Truck Route infringes your copyright, send a notice to <a className="font-bold text-white" href={`mailto:${brand.email}`}>{brand.email}</a>.</p>
        <p className="mt-4">Include your name, contact details, the copyrighted work, the allegedly infringing URL, a good-faith statement, and confirmation that the information is accurate. This placeholder should be reviewed before launch.</p>
      </div>
    </Section>
  );
}
