"use client";
import { analytics, consentStorageKey } from "@/config/analytics";

export type ConsentState = { analytics: boolean; marketing: boolean; decided: boolean };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function gpcEnabled(): boolean {
  return typeof navigator !== "undefined" && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function readConsent(): ConsentState {
  if (typeof window === "undefined") return { analytics: false, marketing: false, decided: false };
  try {
    const raw = window.localStorage.getItem(consentStorageKey);
    if (raw) {
      const parsed = JSON.parse(raw) as ConsentState;
      return { analytics: !!parsed.analytics, marketing: !!parsed.marketing, decided: true };
    }
  } catch {
    /* ignore */
  }
  // Global Privacy Control is honored as an opt-out of non-essential tracking.
  if (gpcEnabled()) return { analytics: false, marketing: false, decided: true };
  return { analytics: false, marketing: false, decided: false };
}

export function saveConsent(c: { analytics: boolean; marketing: boolean }) {
  try {
    window.localStorage.setItem(consentStorageKey, JSON.stringify(c));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event("ttn-consent-change"));
}

/** True only when any tracking is configured AND the visitor has consented. */
export function trackingAllowed(): boolean {
  const c = readConsent();
  return c.analytics || c.marketing;
}

export type TrackEvent =
  | "phone_call_click"
  | "contact_form_submit"
  | "service_page_view"
  | "primary_cta_click";

export function trackEvent(name: TrackEvent, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined" || !trackingAllowed()) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
  if (window.gtag && analytics.ga4Id) window.gtag("event", name, params);

  // Google Ads conversions (marketing consent only, and only if configured)
  const c = readConsent();
  if (c.marketing && window.gtag && analytics.adsId) {
    const label =
      name === "phone_call_click" ? analytics.adsCallLabel : name === "contact_form_submit" ? analytics.adsFormLabel : "";
    if (label) window.gtag("event", "conversion", { send_to: `${analytics.adsId}/${label}` });
  }
}
