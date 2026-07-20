"use client";

import { Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { brand } from "@/lib/content";

type ContactFormProps = {
  mode?: "contact" | "consultation";
};

export function ContactForm({ mode = "contact" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(mode === "consultation" ? "Consultation request" : "General question");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const mailHref = useMemo(() => {
    const subject = encodeURIComponent(`${mode === "consultation" ? "Consultation" : "Contact"}: ${topic}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`);
    return `mailto:${brand.email}?subject=${subject}&body=${body}`;
  }, [email, message, mode, name, topic]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setIsSubmitting(true);

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, topic, message, mode, consent })
    });

    const result = await response.json();
    setIsSubmitting(false);
    setStatus(result.message || result.error || "Your message could not be sent.");

    if (response.ok) {
      setName("");
      setEmail("");
      setMessage("");
      setConsent(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[32px] border border-white/10 bg-[#101B2D]/[0.80] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur md:p-7">
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} className="focus-ring min-h-14 rounded-2xl border border-white/10 bg-white/[0.07] px-4 text-white placeholder:text-slate-500" placeholder="Your name" required minLength={2} />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} className="focus-ring min-h-14 rounded-2xl border border-white/10 bg-white/[0.07] px-4 text-white placeholder:text-slate-500" placeholder="you@example.com" type="email" required />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Topic
          <select value={topic} onChange={(event) => setTopic(event.target.value)} className="focus-ring min-h-14 rounded-2xl border border-white/10 bg-[#152238] px-4 text-white">
            <option>General question</option>
            <option>Consultation request</option>
            <option>Owner operator decision</option>
            <option>New driver guidance</option>
            <option>Cross-border trucking</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Message
          <textarea value={message} onChange={(event) => setMessage(event.target.value)} className="focus-ring min-h-36 resize-y rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-white placeholder:text-slate-500" placeholder="Share what you want help understanding." required minLength={10} />
        </label>
        <label className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-sm leading-6 text-slate-300">
          <input checked={consent} onChange={(event) => setConsent(event.target.checked)} type="checkbox" required className="mt-1 size-4 accent-[#FF7A00]" />
          I consent to Google Truck Route using this information to respond to my request. Newsletter or marketing messages require separate consent.
        </label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button type="submit" disabled={isSubmitting} data-analytics="contact_submission" data-analytics-label={mode} className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#FF7A00] px-5 text-sm font-black text-[#081120] transition hover:bg-[#ff9330] disabled:cursor-not-allowed disabled:opacity-70">
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          Send message
        </button>
        <a href={mailHref} className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-5 text-sm font-bold text-white transition hover:bg-white/[0.12]">
          <Mail size={18} /> Email fallback
        </a>
        <a href={brand.whatsapp} target="_blank" data-analytics="whatsapp_click" data-analytics-label={`${mode} form`} className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-5 text-sm font-bold text-white transition hover:bg-white/[0.12] sm:col-span-2">
          <MessageCircle size={18} /> WhatsApp
        </a>
      </div>
      {status ? <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm leading-6 text-slate-200">{status}</p> : null}
      <p className="mt-4 flex gap-2 text-xs leading-5 text-slate-500">
        <Mail size={16} className="mt-0.5 shrink-0" />
        Messages are validated server-side and can be delivered through Resend when production environment variables are configured.
      </p>
    </form>
  );
}
