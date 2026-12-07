import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { contact } from "@/config/contact";

export function absoluteUrl(path = "/") {
  return `${brand.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

const OG_IMAGE = { url: absoluteUrl("/og-image.png"), width: 1200, height: 630, alt: "Total Tech Net — Better Internet. More Choices." };

type PageSeo = { title: string; description: string; path: string; noindex?: boolean };

export function buildMetadata({ title, description, path, noindex }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: brand.name,
      locale: "en_US",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl("/og-image.png")] },
  };
}

export const orgJsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${brand.siteUrl}/#organization`,
      name: brand.name,
      legalName: brand.legalEntity,
      url: brand.siteUrl,
      logo: absoluteUrl("/icon-512.png"),
      areaServed: "US",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: contact.phoneE164,
          contactType: "customer service",
          areaServed: "US",
          availableLanguage: "English",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${brand.siteUrl}/#website`,
      url: brand.siteUrl,
      name: brand.name,
      publisher: { "@id": `${brand.siteUrl}/#organization` },
    },
  ],
});

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
