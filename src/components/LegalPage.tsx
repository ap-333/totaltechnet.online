import { buildMetadata } from "@/lib/seo";
import { brand } from "@/config/brand";
import { Breadcrumbs } from "./Breadcrumbs";
import { PhoneCTA } from "./PhoneCTA";

export function legalMeta(title: string, description: string, path: string) {
  return buildMetadata({ title, description, path });
}

export function LegalPage({
  title, path, intro, children,
}: { title: string; path: string; intro?: string; children: React.ReactNode }) {
  return (
    <>
      <div className="border-b border-line/60 bg-bg2/40">
        <div className="container-x pb-10 pt-8">
          <Breadcrumbs items={[{ name: title, path }]} />
          <h1 className="mt-6 text-3xl font-extrabold sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-mute">{brand.name} &middot; Operated by {brand.legalEntity} &middot; Last updated: {brand.lastUpdated}</p>
          {intro && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-mute">{intro}</p>}
        </div>
      </div>
      <div className="container-x py-12 sm:py-16">
        <article className="prose-legal max-w-3xl">{children}</article>
        <div className="mt-12 max-w-3xl rounded-2xl border border-line bg-card p-6">
          <p className="text-sm text-mute">Questions about this page? Call us for assistance.</p>
          <PhoneCTA location="legal_page" className="mt-4" />
        </div>
      </div>
    </>
  );
}
