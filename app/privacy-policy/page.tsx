import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

export const metadata = {
  title: "Privacy Policy"
};

export default function PrivacyPolicyPage() {
  return (
    <Section eyebrow="Privacy policy" title="Privacy Policy" intro="This frontend-only website keeps data collection intentionally minimal." className="pt-32">
      <div className="max-w-4xl rounded-[32px] border border-white/10 bg-[#101B2D]/[0.78] p-6 text-sm leading-7 text-slate-300 md:p-8">
        <p>Google Truck Route does not collect payment information or run custom backend tracking in this frontend build.</p>
        <p className="mt-4">If you contact the brand through email, WhatsApp, YouTube, Instagram, TikTok, or Facebook, your information is handled by that platform and by the message you choose to send.</p>
        <p className="mt-4">Future contact integrations should use secure server-side handling, validation, spam protection, and rate limiting before storing or forwarding submissions.</p>
        <p className="mt-4">For privacy questions, email <a className="font-bold text-white" href={`mailto:${brand.email}`}>{brand.email}</a>.</p>
      </div>
    </Section>
  );
}
