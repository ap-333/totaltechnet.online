import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, AlertCircle } from "lucide-react";
import { getService, services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { FAQ } from "@/components/FAQ";
import { CTABanner } from "@/components/CTABanner";
import { Disclosure } from "@/components/Disclosure";
import { JsonLd } from "@/components/JsonLd";
import { ServicePageView } from "@/components/ServicePageView";
import { faqJsonLd } from "@/lib/seo";
import { PhoneCTA } from "@/components/PhoneCTA";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}/` });
}

export const dynamicParams = false;

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <ServicePageView slug={s.slug} />
      <JsonLd data={faqJsonLd(s.faqs)} />
      <PageHero
        crumbs={[{ name: "Internet Services", path: "/services/" }, { name: s.title, path: `/services/${s.slug}/` }]}
        eyebrow={s.eyebrow}
        title={s.heroTitle}
        intro={s.heroIntro}
        image={s.image}
      />

      <Section title={s.overviewTitle}>
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-5 text-[1.02rem] leading-relaxed text-mute">
            {s.overview.map((p) => <p key={p}>{p}</p>)}
          </div>
          <aside className="h-fit rounded-2xl border border-line bg-card p-6">
            <h3 className="text-lg font-bold">Talk it through</h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              Tell our team about your address and what you need, and we will help you explore what may be worth checking.
            </p>
            <PhoneCTA location={`service_${s.slug}_aside`} label="Call Now" className="mt-5 w-full" />
          </aside>
        </div>
      </Section>

      <Section tone="alt" title={s.howTitle}>
        <ol className="grid gap-4 md:grid-cols-2">
          {s.how.map((step, i) => (
            <li key={step} className="flex gap-4 rounded-xl border border-line bg-card p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand/50 bg-brand/10 text-sm font-bold text-brand-hi">{i + 1}</span>
              <p className="text-[0.95rem] leading-relaxed text-mute">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Potential benefits">
        <div className="grid gap-5 sm:grid-cols-2">
          {s.benefits.map((b) => (
            <div key={b.t} className="rounded-xl border border-line bg-card p-6">
              <Check className="h-5 w-5 text-cyan" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold">{b.t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{b.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt" title="Important considerations" intro="Every connection type has trade-offs. These are worth weighing before you enroll with any provider.">
        <div className="grid gap-5 sm:grid-cols-2">
          {s.considerations.map((b) => (
            <div key={b.t} className="rounded-xl border border-line bg-card p-6">
              <AlertCircle className="h-5 w-5 text-brand-hi" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold">{b.t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{b.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Who may benefit">
        <div className="grid gap-5 md:grid-cols-3">
          {s.who.map((w) => (
            <div key={w.t} className="rounded-xl border border-line bg-card p-6">
              <h3 className="text-lg font-bold">{w.t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{w.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt" title="Factors that affect availability" intro="Service availability, plans and pricing depend on the relevant provider and on your service location.">
        <ul className="grid gap-3 sm:grid-cols-2">
          {s.availability.map((a) => (
            <li key={a} className="flex gap-3 rounded-lg border border-line bg-card px-4 py-3 text-[0.95rem] text-mute">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Frequently asked questions" className="pb-8">
        <div className="max-w-3xl"><FAQ items={s.faqs} idPrefix={`faq-${s.slug}`} /></div>
      </Section>

      <div className="container-x"><Disclosure variant="full" /></div>

      <CTABanner title="Ready to Explore Your Options?" text={`Speak with Total Tech Net about ${s.title.toLowerCase()} and your other connectivity options.`} location={`service_${s.slug}_banner`} />

      <Section title="Keep exploring" className="!pt-0">
        <div className="grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}/`} className="rounded-xl border border-line bg-card p-5 hover:border-brand/60">
              <h3 className="font-bold">{o.title}</h3>
              <p className="mt-1 text-sm text-mute">{o.card}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
