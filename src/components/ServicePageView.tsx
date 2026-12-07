"use client";
import { useEffect } from "react";
import { trackEvent } from "@/lib/tracking";

export function ServicePageView({ slug }: { slug: string }) {
  useEffect(() => {
    trackEvent("service_page_view", { service: slug });
    const again = () => trackEvent("service_page_view", { service: slug });
    // Re-fire once if consent is granted after the page loads
    window.addEventListener("ttn-consent-change", again, { once: true });
    return () => window.removeEventListener("ttn-consent-change", again);
  }, [slug]);
  return null;
}
