"use client";

import { Mail, MessageCircle, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { brand } from "@/lib/content";

type ContactFormProps = {
  mode?: "contact" | "consultation";
};

export function ContactForm({ mode = "contact" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(mode === "consultation" ? "Consultation request" : "General question");
  const [message, setMessage] = useState("");

  const mailHref = useMemo(() => {
    const subject = encodeURIComponent(`${mode === "consultation" ? "Consultation" : "Contact"}: ${topic}`);
    const body = encodeURIComponent(`Name: ${name}\nTopic: ${topic}\n\n${message}`);
    return `mailto:${brand.email}?subject=${subject}&body=${body}`;
  }, [message, mode, name, topic]);

  return (
    <form className="rounded-[32px] border border-white/10 bg-[#101B2D]/[0.80] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur md:p-7">
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} className="focus-ring min-h-14 rounded-2xl border border-white/10 bg-white/[0.07] px-4 text-white placeholder:text-slate-500" placeholder="Your name" />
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
          <textarea value={message} onChange={(event) => setMessage(event.target.value)} className="focus-ring min-h-36 resize-y rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-white placeholder:text-slate-500" placeholder="Share what you want help understanding." />
        </label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <a href={mailHref} className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#FF7A00] px-5 text-sm font-black text-[#081120] transition hover:bg-[#ff9330]">
          <Send size={18} /> Open email
        </a>
        <a href={brand.whatsapp} target="_blank" className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-5 text-sm font-bold text-white transition hover:bg-white/[0.12]">
          <MessageCircle size={18} /> WhatsApp
        </a>
      </div>
      <p className="mt-4 flex gap-2 text-xs leading-5 text-slate-500">
        <Mail size={16} className="mt-0.5 shrink-0" />
        Frontend only: this form prepares a secure handoff through email or WhatsApp. A server action with validation and rate limiting can be connected later.
      </p>
    </form>
  );
}
