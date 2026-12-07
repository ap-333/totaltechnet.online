"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { gpcEnabled, readConsent, saveConsent } from "@/lib/tracking";

export function ManageCookies() {
  return (
    <button
      type="button"
      className="hover:text-white"
      onClick={() => window.dispatchEvent(new Event("ttn-open-consent"))}
    >
      Cookie Preferences
    </button>
  );
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const [marketingOn, setMarketingOn] = useState(false);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    const c = readConsent();
    setGpc(gpcEnabled());
    setAnalyticsOn(c.analytics);
    setMarketingOn(c.marketing);
    setOpen(!c.decided);
    const reopen = () => {
      const cur = readConsent();
      setAnalyticsOn(cur.analytics);
      setMarketingOn(cur.marketing);
      setCustomize(true);
      setOpen(true);
    };
    window.addEventListener("ttn-open-consent", reopen);
    return () => window.removeEventListener("ttn-open-consent", reopen);
  }, []);

  const choose = (a: boolean, m: boolean) => {
    saveConsent({ analytics: a, marketing: m });
    setOpen(false);
    setCustomize(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed bottom-20 left-3 right-3 z-50 mx-auto max-w-2xl rounded-xl border border-line bg-card p-5 shadow-soft md:bottom-5 md:left-5 md:right-auto"
    >
      <h2 id="cookie-title" className="font-display text-base font-bold">Your privacy choices</h2>
      <p className="mt-2 text-sm leading-relaxed text-mute">
        We use essential storage to run this site (including remembering this choice). With your permission we may
        also use analytics and advertising measurement to understand how the site is used. Nothing non-essential runs
        until you choose.{" "}
        <Link href="/privacy-policy/" className="text-brand-hi underline underline-offset-2">Privacy Policy</Link>
      </p>
      {gpc && (
        <p className="mt-2 text-xs text-cyan">A Global Privacy Control signal was detected and is treated as an opt-out.</p>
      )}
      {customize && (
        <div className="mt-4 space-y-3 text-sm">
          <label className="flex items-start gap-3">
            <input type="checkbox" checked disabled className="mt-1 h-4 w-4" />
            <span><strong className="text-ink">Essential</strong> <span className="text-mute">— always on; required for the site to function.</span></span>
          </label>
          <label className="flex items-start gap-3">
            <input type="checkbox" checked={analyticsOn} onChange={(e) => setAnalyticsOn(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" />
            <span><strong className="text-ink">Analytics</strong> <span className="text-mute">— helps us understand page use and click-to-call activity.</span></span>
          </label>
          <label className="flex items-start gap-3">
            <input type="checkbox" checked={marketingOn} onChange={(e) => setMarketingOn(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" />
            <span><strong className="text-ink">Advertising measurement</strong> <span className="text-mute">— lets us measure whether ads led to a call or inquiry.</span></span>
          </label>
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {customize ? (
          <button type="button" onClick={() => choose(analyticsOn, marketingOn)} className="rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4ed8]">
            Save preferences
          </button>
        ) : (
          <>
            <button type="button" onClick={() => choose(true, true)} className="rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4ed8]">Accept all</button>
            <button type="button" onClick={() => choose(false, false)} className="rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:border-brand">Decline non-essential</button>
            <button type="button" onClick={() => setCustomize(true)} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-mute hover:text-white">Customize</button>
          </>
        )}
      </div>
    </div>
  );
}
