import { ArrowRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ConsultationCta() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="sky-panel mx-auto max-w-[88rem] overflow-hidden rounded-[36px] border border-white/10 p-7 shadow-[0_32px_110px_rgba(0,0,0,0.32)] md:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#FF7A00]">Consultation</p>
            <h2 className="font-heading text-3xl font-black leading-tight text-white sm:text-5xl">Make the next trucking decision with better context.</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
              Use a focused conversation to understand owner-operator decisions, newcomer expectations, cross-border basics, or the real cost of a move before you commit.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Button href="/consultation" className="gap-2">Book Consultation <ArrowRight size={18} /></Button>
            <Button href="mailto:calgarylife22@gmail.com" variant="secondary" className="gap-2">Email Directly <PhoneCall size={18} /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
