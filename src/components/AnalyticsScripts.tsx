"use client";
import { useEffect } from "react";
import { analytics } from "@/config/analytics";
import { readConsent } from "@/lib/tracking";

/**
 * Loads GTM / GA4 / Google Ads ONLY when an ID is configured AND the visitor consented.
 * Renders nothing. Placeholder IDs are never invented.
 */
export function AnalyticsScripts() {
  useEffect(() => {
    let loaded = false;
    const load = () => {
      if (loaded) return;
      const c = readConsent();
      if (!c.analytics && !c.marketing) return;
      const { gtmId, ga4Id, adsId } = analytics;
      if (!gtmId && !ga4Id && !adsId) return;
      loaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function (...args: unknown[]) {
        window.dataLayer!.push(args);
      };
      window.gtag("consent", "default", { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      window.gtag("consent", "update", {
        analytics_storage: c.analytics ? "granted" : "denied",
        ad_storage: c.marketing ? "granted" : "denied",
        ad_user_data: c.marketing ? "granted" : "denied",
        ad_personalization: c.marketing ? "granted" : "denied",
      });
      const add = (src: string) => {
        const s = document.createElement("script");
        s.async = true;
        s.src = src;
        document.head.appendChild(s);
      };
      if (gtmId) {
        window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        add(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`);
      }
      const gtagId = ga4Id || adsId;
      if (gtagId && !gtmId) {
        add(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagId)}`);
        window.gtag("js", new Date());
        if (ga4Id && c.analytics) window.gtag("config", ga4Id);
        if (adsId && c.marketing) window.gtag("config", adsId);
      }
    };
    load();
    window.addEventListener("ttn-consent-change", load);
    return () => window.removeEventListener("ttn-consent-change", load);
  }, []);
  return null;
}
