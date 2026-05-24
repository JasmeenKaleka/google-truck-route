import { ContactForm } from "@/components/contact-form";
import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

export const metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <Section eyebrow="Contact" title="Reach Google Truck Route directly." intro="Send a clear question, collaboration note, or platform message. For urgent mobile updates, WhatsApp is available too." className="pt-32">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[32px] border border-white/10 bg-[#152238]/[0.78] p-6">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FF7A00]">Direct email</p>
          <a href={`mailto:${brand.email}`} className="mt-3 block break-words font-heading text-2xl font-black text-white">{brand.email}</a>
          <p className="mt-5 text-sm leading-6 text-slate-400">
            The current build is frontend only. The form intentionally opens your email client instead of pretending a backend exists.
          </p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
