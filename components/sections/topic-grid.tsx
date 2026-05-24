import { topics } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function TopicGrid() {
  return (
    <Section
      eyebrow="Industry topics"
      title="Practical road knowledge, explained without noise."
      intro="The channel focuses on decisions drivers actually face: income, risk, equipment costs, freight pressure, and the realities of building a trucking life."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((topic, index) => {
          const Icon = topic.icon;
          return (
            <Reveal key={topic.title} delay={index * 0.035}>
              <article className="h-full rounded-[28px] border border-white/10 bg-[#152238]/[0.82] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#FF7A00]/40">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-[#FF7A00]/12 text-[#FF7A00]">
                  <Icon size={22} />
                </div>
                <h3 className="font-heading text-xl font-black leading-tight text-white">{topic.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{topic.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
