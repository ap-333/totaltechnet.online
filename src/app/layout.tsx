import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { CookieConsent } from "@/components/CookieConsent";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { JsonLd } from "@/components/JsonLd";
import { brand } from "@/config/brand";
import { orgJsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: "Total Tech Net | Explore Internet Connectivity Options", template: "%s | Total Tech Net" },
  description:
    "Explore internet connectivity options with Total Tech Net. Get independent assistance with fiber, cable, wireless home internet and broadband inquiries.",
  applicationName: brand.name,
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }], apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }] },
  authors: [{ name: brand.legalEntity }],
  openGraph: { siteName: brand.name, type: "website", locale: "en_US", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Total Tech Net — Better Internet. More Choices." }] },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
  category: "technology",
};

export const viewport: Viewport = { themeColor: "#080D18", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://googleads.g.doubleclick.net https://www.googleadservices.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.google.com; font-src 'self' data:; connect-src 'self' https: ; frame-src https://www.googletagmanager.com https://td.doubleclick.net; base-uri 'self'; object-src 'none'" />
      </head>
      <body className="min-h-screen">
        <a href="#main" className="sr-only z-[60] rounded-md bg-cta px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          Skip to main content
        </a>
        <JsonLd data={orgJsonLd()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <CookieConsent />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
