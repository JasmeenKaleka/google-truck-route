"use client";

import posthog from "posthog-js";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { getStoredConsent } from "@/components/cookie-consent";

const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY || "";
const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

function PostHogTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialized = useRef(false);

  useEffect(() => {
    function configure() {
      const consent = getStoredConsent();

      if (!posthogKey || !consent?.analytics) {
        if (initialized.current) {
          posthog.opt_out_capturing();
        }
        return;
      }

      if (!initialized.current) {
        posthog.init(posthogKey, {
          api_host: posthogHost,
          capture_pageview: false,
          persistence: "localStorage+cookie"
        });
        initialized.current = true;
      }

      posthog.opt_in_capturing();
    }

    configure();
    window.addEventListener("cookie-consent-updated", configure);
    return () => window.removeEventListener("cookie-consent-updated", configure);
  }, []);

  useEffect(() => {
    const consent = getStoredConsent();
    if (!initialized.current || !consent?.analytics) {
      return;
    }

    const url = `${window.location.origin}${pathname}${searchParams.size ? `?${searchParams.toString()}` : ""}`;
    posthog.capture("$pageview", { $current_url: url });
  }, [pathname, searchParams]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const element = target?.closest<HTMLElement>("[data-analytics], a[href]");
      const consent = getStoredConsent();

      if (!element || !initialized.current || !consent?.analytics) {
        return;
      }

      const href = element instanceof HTMLAnchorElement ? element.href : undefined;
      const explicitEvent = element.dataset.analytics;
      const eventName = explicitEvent || (href && !href.startsWith(window.location.origin) ? "external_link_click" : "cta_click");

      posthog.capture(eventName, {
        label: element.dataset.analyticsLabel || element.textContent?.trim() || href,
        href
      });
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}

export function PostHogProvider() {
  return (
    <Suspense fallback={null}>
      <PostHogTracker />
    </Suspense>
  );
}
