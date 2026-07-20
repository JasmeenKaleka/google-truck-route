"use client";

import { useEffect, useState } from "react";

type ConsentState = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

const consentKey = "gtr-cookie-consent";

const defaultConsent: ConsentState = {
  necessary: true,
  analytics: false,
  marketing: false
};

function saveConsent(consent: ConsentState) {
  localStorage.setItem(consentKey, JSON.stringify(consent));
  window.dispatchEvent(new CustomEvent("cookie-consent-updated", { detail: consent }));
}

export function getStoredConsent(): ConsentState | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = localStorage.getItem(consentKey);
  if (!value) {
    return null;
  }

  try {
    return { ...defaultConsent, ...JSON.parse(value) };
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [draft, setDraft] = useState<ConsentState>(defaultConsent);

  useEffect(() => {
    queueMicrotask(() => {
      const existing = getStoredConsent();
      if (!existing) {
        setVisible(true);
      } else {
        setDraft(existing);
      }
    });
  }, []);

  function commit(consent: ConsentState) {
    saveConsent(consent);
    setDraft(consent);
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] border-t border-white/10 bg-[#081120]/95 px-4 py-4 shadow-2xl backdrop-blur-xl sm:px-6">
      <div className="mx-auto grid max-w-[88rem] gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="font-heading text-lg font-black text-white">Cookie preferences</p>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
            Necessary cookies keep the site working. Analytics cookies help improve content and are only enabled with consent.
          </p>
          {customizing ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-sm text-slate-200">
                <input type="checkbox" checked disabled className="mt-1 size-4 accent-[#FF7A00]" />
                Necessary cookies
              </label>
              <label className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-sm text-slate-200">
                <input
                  type="checkbox"
                  checked={draft.analytics}
                  onChange={(event) => setDraft((current) => ({ ...current, analytics: event.target.checked }))}
                  className="mt-1 size-4 accent-[#FF7A00]"
                />
                Analytics cookies
              </label>
            </div>
          ) : null}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row lg:justify-end">
          <button type="button" onClick={() => commit(defaultConsent)} className="focus-ring min-h-11 rounded-full border border-white/10 px-4 text-sm font-bold text-white hover:bg-white/[0.08]">
            Reject
          </button>
          <button type="button" onClick={() => setCustomizing((value) => !value)} className="focus-ring min-h-11 rounded-full border border-white/10 px-4 text-sm font-bold text-white hover:bg-white/[0.08]">
            Customize
          </button>
          <button type="button" onClick={() => commit(customizing ? draft : { necessary: true, analytics: true, marketing: false })} className="focus-ring min-h-11 rounded-full bg-[#FF7A00] px-4 text-sm font-black text-[#081120] hover:bg-[#ff9330]">
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
