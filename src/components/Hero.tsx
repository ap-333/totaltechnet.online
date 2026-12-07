import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PhoneCTA } from "./PhoneCTA";
import { HeroVisual } from "./HeroVisual";
import { brand } from "@/config/brand";
import { PhotoBg } from "./PhotoBg";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      <PhotoBg src="/images/tower.jpg" priority strength="strong" />
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(52,133,255,0.22),transparent)]" />
      <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-mute">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
            Independent Internet Connectivity Assistance
          </p>
          <h1 className="text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl">
            Better Internet.<br />
            <span className="bg-gradient-to-r from-brand to-cyan bg-clip-text text-transparent">More Choices.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
            Finding the right internet connection shouldn&rsquo;t be complicated. {brand.name} helps you explore
            connectivity options, understand available services, and get assistance finding an internet solution that
            fits your needs.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PhoneCTA variant="large" label="Call Now" location="hero" className="!px-7 !py-4 !text-lg" />
            <Link
              href="/services/"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-card/60 px-6 py-4 text-base font-semibold text-ink transition-colors hover:border-brand"
            >
              Explore Internet Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-5 flex max-w-xl items-start gap-2 text-sm text-mute">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
            <span>{brand.disclosureShort}</span>
          </p>
        </div>
        <div className="mx-auto w-full max-w-lg lg:max-w-none">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
