import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

export const metadata = {
  title: "Terms"
};

export default function TermsPage() {
  return (
    <Section eyebrow="Terms" title="Terms of Service" intro="These terms are placeholders for legal review before production launch." className="pt-32">
      <div className="max-w-4xl rounded-[32px] border border-white/10 bg-[#101B2D]/[0.78] p-6 text-sm leading-7 text-slate-300 md:p-8">
        <p>By using Google Truck Route, visitors agree to use the website for educational purposes and to avoid unlawful, abusive, or disruptive activity.</p>
        <p className="mt-4">Content about trucking, tickets, CVOR, dispatch, business decisions, and consultations is general information. It is not legal, tax, financial, immigration, insurance, safety compliance, or professional advice.</p>
        <p className="mt-4">Payments, external social platforms, Calendly, WhatsApp, and other third-party services operate under their own terms. Users are responsible for reviewing those terms before using those services.</p>
        <p className="mt-4">Questions can be sent to <a className="font-bold text-white" href={`mailto:${brand.email}`}>{brand.email}</a>.</p>
      </div>
    </Section>
  );
}
