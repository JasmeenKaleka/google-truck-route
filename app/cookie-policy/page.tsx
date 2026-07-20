import { Section } from "@/components/ui/section";

export const metadata = {
  title: "Cookie Policy"
};

export default function CookiePolicyPage() {
  return (
    <Section eyebrow="Cookie policy" title="Cookie Policy" intro="Cookie controls are designed to keep analytics off until visitors consent." className="pt-32">
      <div className="max-w-4xl rounded-[32px] border border-white/10 bg-[#101B2D]/[0.78] p-6 text-sm leading-7 text-slate-300 md:p-8">
        <p>Necessary storage supports core website behavior such as remembering cookie preferences.</p>
        <p className="mt-4">Analytics cookies are optional and are used only after a visitor accepts or customizes consent to allow analytics. PostHog page views and click events are disabled until consent is granted.</p>
        <p className="mt-4">Marketing cookies are not enabled in this build. Future advertising or remarketing tools must be added behind explicit consent and reviewed for Canadian compliance.</p>
      </div>
    </Section>
  );
}
