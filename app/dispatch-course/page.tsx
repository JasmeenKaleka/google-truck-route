import { GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/section";

export const metadata = {
  title: "Dispatch Course"
};

export default function DispatchCoursePage() {
  return (
    <Section
      eyebrow="Dispatch Course"
      title="Coming Soon"
      intro="A dispatch course is planned for a future release. Course details, modules, pricing, and enrollment information will be added after the curriculum is ready."
      className="pt-32"
    >
      <div className="max-w-3xl rounded-[28px] border border-white/10 bg-[#101B2D]/[0.80] p-6 md:p-8">
        <GraduationCap size={34} className="text-[#FF7A00]" />
        <p className="mt-5 text-base leading-7 text-slate-300">
          This page is intentionally reserved as a production route so navigation, SEO, and future analytics can be prepared without publishing incomplete course content.
        </p>
      </div>
    </Section>
  );
}
