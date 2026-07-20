import { testimonials } from "@/lib/content";
import { Section } from "@/components/ui/section";

export function Testimonials() {
  return (
    <Section eyebrow="Viewer trust" title="Built for people who need straight answers.">
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((item) => (
          <figure key={item.name} className="rounded-[28px] border border-white/10 bg-white/[0.07] p-6">
            <blockquote className="text-lg font-semibold leading-8 text-white">
              <span aria-hidden="true">&quot;</span>
              {item.quote}
              <span aria-hidden="true">&quot;</span>
            </blockquote>
            <figcaption className="mt-5 text-sm font-bold text-[#FF7A00]">{item.name}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
