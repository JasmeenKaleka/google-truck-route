import type { ReactNode } from "react";

type SectionProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ eyebrow, title, intro, children, className = "" }: SectionProps) {
  return (
    <section className={`px-4 py-16 sm:px-6 lg:px-8 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-[88rem]">
        <div className="mb-9 max-w-4xl">
          {eyebrow ? <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#FF7A00]">{eyebrow}</p> : null}
          <h2 className="font-heading text-3xl font-black leading-tight text-white sm:text-5xl">{title}</h2>
          {intro ? <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">{intro}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
