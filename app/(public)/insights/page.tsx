import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { insights, topics } from "@/lib/content";

export const metadata = {
  title: "Insights"
};

export default function InsightsPage() {
  return (
    <Section eyebrow="Insights" title="Short trucking notes for better decisions." intro="Concise articles can be connected to a CMS later. For now, this page is structured as a clean frontend blog index." className="pt-32">
      <div className="grid gap-5 lg:grid-cols-3">
        {insights.map((post) => (
          <article key={post.title} className="rounded-[28px] border border-white/10 bg-[#152238]/[0.78] p-6 transition hover:-translate-y-1 hover:border-[#FF7A00]/45">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF7A00]">{post.date}</p>
            <h2 className="mt-4 font-heading text-2xl font-black leading-tight text-white">{post.title}</h2>
            <p className="mt-4 text-sm leading-6 text-slate-400">{post.excerpt}</p>
            <a href="/videos" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white">Watch related videos <ArrowUpRight size={17} /></a>
          </article>
        ))}
      </div>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((topic) => (
          <a key={topic.title} href="/videos" className="rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-4 text-sm font-bold text-slate-200 transition hover:border-[#FF7A00]/45">
            {topic.title}
          </a>
        ))}
      </div>
    </Section>
  );
}
