import { Section } from "@/components/ui/section";

export const metadata = {
  title: "Disclaimer"
};

export default function DisclaimerPage() {
  return (
    <Section eyebrow="Disclaimer" title="Educational Information Only" intro="No legal, tax, financial, immigration, insurance, or safety compliance advice is provided by this website." className="pt-32">
      <div className="max-w-4xl rounded-[32px] border border-white/10 bg-[#101B2D]/[0.78] p-6 text-sm leading-7 text-slate-300 md:p-8">
        <p>Google Truck Route shares general trucking education and practical commentary. Visitors should consult qualified professionals before acting on legal, CVOR, ticket, contract, tax, insurance, immigration, or safety compliance matters.</p>
        <p className="mt-4">External links are provided for convenience. Google Truck Route is not responsible for third-party content, platform availability, or third-party policies.</p>
      </div>
    </Section>
  );
}
