import { DonationForm } from "@/components/donation-form";
import { Section } from "@/components/ui/section";

export function SupportUsSection() {
  return (
    <Section
      eyebrow="Support Us"
      title="Help keep practical trucking education available."
      intro="One-time donations support video research, road education, website resources, and community updates. Recurring donations can be added later without changing the public workflow."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-start">
        <div className="rounded-[28px] border border-white/10 bg-[#101B2D]/[0.80] p-6 md:p-8">
          <p className="text-base leading-7 text-slate-300">
            Contributions are processed securely through Stripe. The website never stores card numbers, and payment details stay with Stripe. Donation records can be connected to Supabase for receipts and reporting after production keys and policies are configured.
          </p>
          <p className="mt-4 text-sm leading-6 text-slate-500">
            Donations are voluntary and are not legal, tax, or financial advice. Add tax receipt language only after professional review.
          </p>
        </div>
        <DonationForm />
      </div>
    </Section>
  );
}
