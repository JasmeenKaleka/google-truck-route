"use client";

import { Loader2, Send } from "lucide-react";
import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setIsSubmitting(true);

    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, consent })
    });
    const result = await response.json();

    setIsSubmitting(false);
    setStatus(result.message || result.error || "Newsletter signup is unavailable.");

    if (response.ok) {
      setEmail("");
      setConsent(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-xl rounded-[24px] border border-white/10 bg-white/[0.05] p-4">
      <label className="grid gap-2 text-sm font-bold text-slate-200">
        Newsletter
        <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required placeholder="you@example.com" className="focus-ring min-h-12 rounded-2xl border border-white/10 bg-[#081120]/70 px-4 text-white placeholder:text-slate-500" />
      </label>
      <label className="mt-3 flex gap-3 text-xs leading-5 text-slate-400">
        <input checked={consent} onChange={(event) => setConsent(event.target.checked)} type="checkbox" required className="mt-0.5 size-4 accent-[#FF7A00]" />
        I consent to receive email updates from Google Truck Route and understand I can unsubscribe later.
      </label>
      <button type="submit" disabled={isSubmitting} data-analytics="cta" data-analytics-label="Newsletter signup" className="focus-ring mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#FF7A00] px-4 text-sm font-black text-[#081120] transition hover:bg-[#ff9330] disabled:cursor-not-allowed disabled:opacity-70">
        {isSubmitting ? <Loader2 size={17} className="animate-spin" /> : <Send size={17} />}
        Sign Up
      </button>
      {status ? <p className="mt-3 text-xs leading-5 text-slate-300">{status}</p> : null}
    </form>
  );
}
