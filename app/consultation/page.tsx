import { CalendlyConsultation } from "@/components/calendly-consultation";
import { ContactForm } from "@/components/contact-form";
import { Section } from "@/components/ui/section";

const consultationTopics = ["Owner operator path", "Lease purchase review", "New driver expectations", "Canada-USA trucking basics", "Fuel and expense planning"];

export const metadata = {
  title: "Consultation"
};

export default function ConsultationPage() {
  return (
    <Section eyebrow="Consultation" title="Focused guidance before a trucking decision gets expensive." intro="Use this page to start a practical conversation around the road, the numbers, and the tradeoffs." className="pt-32">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[32px] border border-white/10 bg-[#152238]/[0.78] p-6 md:p-8">
          <h2 className="font-heading text-2xl font-black text-white">Useful topics for a call</h2>
          <div className="mt-6 grid gap-3">
            {consultationTopics.map((topic) => (
              <div key={topic} className="rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-4 text-sm font-bold text-slate-200">{topic}</div>
            ))}
          </div>
        </div>
        <ContactForm mode="consultation" />
      </div>
      <div className="mt-8">
        <CalendlyConsultation />
      </div>
    </Section>
  );
}
