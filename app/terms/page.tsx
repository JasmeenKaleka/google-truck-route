import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

export const metadata = {
  title: "Terms"
};

export default function TermsPage() {
  return (
    <Section eyebrow="Terms" title="Terms and Conditions" intro="These terms describe the frontend website and educational content experience." className="pt-32">
      <div className="max-w-4xl rounded-[32px] border border-white/10 bg-[#101B2D]/[0.78] p-6 text-sm leading-7 text-slate-300 md:p-8">
        <p>The content on Google Truck Route is educational and based on practical trucking discussion. It is not legal, tax, financial, immigration, or safety compliance advice.</p>
        <p className="mt-4">Drivers and owner operators should verify regulations, contracts, insurance requirements, tax obligations, and carrier policies with qualified professionals before making decisions.</p>
        <p className="mt-4">External links open third-party platforms including YouTube, WhatsApp, Instagram, TikTok, Facebook, and email clients. Those services operate under their own terms.</p>
        <p className="mt-4">Questions can be sent to <a className="font-bold text-white" href={`mailto:${brand.email}`}>{brand.email}</a>.</p>
      </div>
    </Section>
  );
}
