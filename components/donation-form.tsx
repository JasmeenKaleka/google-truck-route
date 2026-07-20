"use client";

import { HeartHandshake, Loader2 } from "lucide-react";
import { FormEvent, useState } from "react";

const donationAmounts = [10, 25, 50, 100];

export function DonationForm() {
  const [amount, setAmount] = useState(25);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const response = await fetch("/api/donations/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, cadence: "one_time" })
    });

    const result = await response.json();
    setIsSubmitting(false);

    if (response.ok && result.url) {
      window.location.href = result.url;
      return;
    }

    setMessage(result.error || "Donation checkout is not available yet.");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[28px] border border-white/10 bg-[#152238]/[0.82] p-5">
      <fieldset className="grid gap-3">
        <legend className="text-sm font-black text-white">Choose a one-time amount</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {donationAmounts.map((value) => (
            <label key={value} className="focus-within:ring-4 focus-within:ring-[#FF7A00]/25">
              <input
                checked={amount === value}
                className="peer sr-only"
                name="amount"
                onChange={() => setAmount(value)}
                type="radio"
              />
              <span className="block cursor-pointer rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-center text-sm font-black text-slate-200 peer-checked:border-[#FF7A00] peer-checked:bg-[#FF7A00] peer-checked:text-[#081120]">
                ${value}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <button
        type="submit"
        disabled={isSubmitting}
        data-analytics="donation_click"
        data-analytics-label={`Donation ${amount}`}
        className="focus-ring mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FF7A00] px-5 text-sm font-black text-[#081120] transition hover:bg-[#ff9330] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <HeartHandshake size={18} />}
        Donate ${amount}
      </button>
      {message ? <p className="mt-3 text-sm leading-6 text-amber-200">{message}</p> : null}
    </form>
  );
}
