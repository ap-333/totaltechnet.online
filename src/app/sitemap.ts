import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";
import { services } from "@/content/services";
import { legalNav } from "@/config/nav";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-07");
  const core = ["/", "/services/", "/about-us/", "/contact/"];
  const svc = services.map((s) => `/services/${s.slug}/`);
  const legal: string[] = legalNav.map((l) => l.href);
  return [...core, ...svc, ...legal].map((p) => ({
    url: `${brand.siteUrl}${p}`,
    lastModified: now,
    changeFrequency: p === "/" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : p.startsWith("/services") || p === "/contact/" ? 0.8 : legal.includes(p) ? 0.3 : 0.6,
  }));
}
