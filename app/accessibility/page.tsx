import { Section } from "@/components/ui/section";
import { brand } from "@/lib/content";

export const metadata = {
  title: "Accessibility Statement"
};

export default function AccessibilityPage() {
  return (
    <Section eyebrow="Accessibility" title="Accessibility Statement" intro="Google Truck Route aims to meet WCAG 2.2 AA where practical." className="pt-32">
      <div className="max-w-4xl rounded-[32px] border border-white/10 bg-[#101B2D]/[0.78] p-6 text-sm leading-7 text-slate-300 md:p-8">
        <p>The website uses semantic landmarks, visible focus states, keyboard-accessible links and buttons, descriptive image alt text, and form labels.</p>
        <p className="mt-4">Accessibility is reviewed during production changes. If you find a barrier, email <a className="font-bold text-white" href={`mailto:${brand.email}`}>{brand.email}</a> with the page URL, device, browser, and a short description.</p>
      </div>
    </Section>
  );
}
