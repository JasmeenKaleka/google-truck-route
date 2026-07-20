import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

export const metadata = {
  title: "Privacy Policy"
};

export default function PrivacyPolicyPage() {
  return (
    <Section eyebrow="Privacy policy" title="Privacy Policy" intro="This policy is a production placeholder and should be reviewed by Canadian legal counsel before launch." className="pt-32">
      <div className="max-w-4xl rounded-[32px] border border-white/10 bg-[#101B2D]/[0.78] p-6 text-sm leading-7 text-slate-300 md:p-8">
        <p>Google Truck Route collects only the information needed to operate the website, respond to contact or consultation requests, process donations through Stripe, manage newsletter consent, and understand site performance when analytics consent is granted.</p>
        <p className="mt-4">Contact and newsletter data may be stored in Supabase and delivered through Resend. Donation checkout is handled by Stripe. Social links and WhatsApp links are operated by third-party platforms under their own privacy terms.</p>
        <p className="mt-4">The website is designed for PIPEDA-aware data minimization, consent logging, access requests, correction requests, deletion requests, and privacy-first analytics. Final retention periods and lawful basis language require legal review.</p>
        <p className="mt-4">For privacy questions, email <a className="font-bold text-white" href={`mailto:${brand.email}`}>{brand.email}</a>.</p>
      </div>
    </Section>
  );
}
