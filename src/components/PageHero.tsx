import { Breadcrumbs } from "./Breadcrumbs";
import { PhoneCTA } from "./PhoneCTA";
import { Disclosure } from "./Disclosure";
import { PhotoBg } from "./PhotoBg";

export function PageHero({
  crumbs, eyebrow, title, intro, cta = true, children, image,
}: {
  image?: string;
  crumbs: { name: string; path: string }[]; eyebrow?: string; title: string; intro?: string; cta?: boolean; children?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-line/60">
      {image && <PhotoBg src={image} priority />}
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(52,133,255,0.22),transparent)]" />
      <div className="container-x relative pb-14 pt-8 sm:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 max-w-3xl">
          {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan">{eyebrow}</p>}
          <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 text-lg leading-relaxed text-mute">{intro}</p>}
          {cta && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PhoneCTA variant="primary" label="Speak With Our Team" location="page_hero" className="!px-6 !py-3.5" />
            </div>
          )}
          {children}
          <Disclosure variant="short" className="mt-6 max-w-xl" />
        </div>
      </div>
    </div>
  );
}
