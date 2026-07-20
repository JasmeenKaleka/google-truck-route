"use client";

import { CalendarCheck, ExternalLink } from "lucide-react";

const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "";

export function CalendlyConsultation() {
  const isConfigured = calendlyUrl.startsWith("https://");

  function openPopup() {
    if (!isConfigured) {
      return;
    }

    window.open(calendlyUrl, "calendly-consultation", "noopener,noreferrer,width=960,height=760");
  }

  return (
    <div className="rounded-[32px] border border-white/10 bg-[#101B2D]/[0.80] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur md:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF7A00]">Book a Consultation</p>
          <h2 className="mt-2 font-heading text-2xl font-black text-white">Schedule directly with Calendly.</h2>
        </div>
        <button
          type="button"
          onClick={openPopup}
          disabled={!isConfigured}
          data-analytics="consultation_booking"
          data-analytics-label="Calendly popup"
          className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FF7A00] px-5 text-sm font-black text-[#081120] transition hover:bg-[#ff9330] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <CalendarCheck size={18} />
          Open Popup
        </button>
      </div>

      {isConfigured ? (
        <>
          <iframe
            title="Book a Google Truck Route consultation"
            src={calendlyUrl}
            className="mt-6 h-[680px] w-full rounded-[24px] border border-white/10 bg-white"
            loading="lazy"
          />
          <a
            href={calendlyUrl}
            target="_blank"
            data-analytics="external_link"
            data-analytics-label="Calendly direct"
            className="focus-ring mt-4 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-slate-200 transition hover:bg-white/[0.08] hover:text-white"
          >
            Open Calendly in a new tab <ExternalLink size={16} />
          </a>
        </>
      ) : (
        <p className="mt-5 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100">
          Add NEXT_PUBLIC_CALENDLY_URL to .env.local to enable the embedded calendar and popup booking.
        </p>
      )}
    </div>
  );
}
