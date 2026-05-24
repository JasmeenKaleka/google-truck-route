import Image from "next/image";
import { ArrowRight, CalendarDays, MapPin, Users, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <Image
        src="/images/truck-hero.png"
        alt="Cinematic semi truck driving on an open Canadian highway at sunset"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,17,32,0.96)_0%,rgba(8,17,32,0.72)_44%,rgba(8,17,32,0.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,17,32,0.35)_0%,rgba(8,17,32,0.2)_55%,#081120_100%)]" />
      <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-[88rem] content-center gap-12 lg:grid-cols-[1.08fr_0.72fr] lg:items-end">
        <div className="max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-200 backdrop-blur-md">
            <MapPin size={15} className="text-[#FF7A00]" />
            Canada based trucking education
          </div>
          <h1 className="font-heading text-5xl font-black leading-[0.96] text-white sm:text-7xl lg:text-8xl">
            The Truth About Modern Trucking
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Real trucking education for drivers, owner operators, and newcomers across Canada & USA.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={brand.youtube} target="_blank" className="gap-2">
              Watch Videos <Youtube size={18} />
            </Button>
            <Button href="/consultation" variant="secondary" className="gap-2">
              Book Consultation <ArrowRight size={18} />
            </Button>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {[
            { label: "Subscribers", value: brand.subscribers, icon: Users },
            { label: "Country", value: brand.country, icon: MapPin },
            { label: "Joined", value: brand.joined, icon: CalendarDays }
          ].map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className="rounded-[28px] border border-white/10 bg-[#101B2D]/[0.72] p-5 shadow-[0_22px_70px_rgba(0,0,0,0.24)] backdrop-blur-md">
                <Icon size={22} className="text-[#FF7A00]" />
                <p className="mt-4 font-heading text-3xl font-black text-white">{metric.value}</p>
                <p className="mt-1 text-sm font-semibold text-slate-400">{metric.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
