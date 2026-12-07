import Link from "next/link";
import { Compass, Layers, UserCheck, PhoneCall, Home as HomeIcon, Users, Truck, Search, ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQ } from "@/components/FAQ";
import { CTABanner } from "@/components/CTABanner";
import { PhoneCTA } from "@/components/PhoneCTA";
import { Disclosure } from "@/components/Disclosure";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/content/services";
import { homeFaqs } from "@/content/faqs";
import { faqJsonLd } from "@/lib/seo";
import Image from "next/image";
import { PhotoBg } from "@/components/PhotoBg";

export const metadata = buildMetadata({
  title: "Total Tech Net | Explore Internet Connectivity Options",
  description:
    "Explore internet connectivity options with Total Tech Net. Get independent assistance with fiber, cable, wireless home internet and broadband inquiries.",
  path: "/",
});
// Use the full title without the "| Total Tech Net" template suffix
metadata.title = { absolute: "Total Tech Net | Explore Internet Connectivity Options" };

const why = [
  { icon: UserCheck, t: "Independent Assistance", d: "Get assistance exploring internet connectivity options through an independent business." },
  { icon: Layers, t: "Multiple Connectivity Options", d: "Explore different internet technologies and service possibilities." },
  { icon: Compass, t: "Personalized Guidance", d: "Discuss your requirements and understand which options may be worth exploring." },
  { icon: PhoneCall, t: "Convenient Phone Assistance", d: "Speak directly with our team for help with your internet service inquiry." },
];

const steps = [
  { t: "Get in Touch", d: "Call Total Tech Net to discuss your internet connectivity requirements." },
  { t: "Share Your Requirements", d: "Tell our team about your location, internet needs and preferred connection type." },
  { t: "Explore Available Options", d: "Receive assistance exploring relevant service possibilities, subject to actual availability and business arrangements." },
  { t: "Next Steps", d: "Where applicable, get assistance with the appropriate provider's enrollment or connection process." },
];

const who = [
  { img: "/images/house.jpg", icon: Users, t: "Individuals and Families", d: "Whether it is a household of one or a busy home full of devices, the right connection depends on how you use it. Tell us who is online, what they do (streaming, school, remote work, gaming) and what you want to improve, and we will help you explore options that suit that picture." },
  { img: "/images/tower.jpg", icon: Truck, t: "People Moving to a New Home", d: "A move is a good moment to set up the right connection. Bring your new address and move-in date. We can help you understand what to ask about, from installation lead times to equipment and fees, so internet is not an afterthought on moving day." },
  { img: "/images/switch.jpg", icon: Search, t: "Consumers Exploring Better Connectivity", d: "If your current service is not meeting your needs, or you are simply curious about alternatives like fiber or wireless home internet, we can explain how the options differ and what is worth looking into at your address. For issues with an existing account, contact your provider directly." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <Hero />

      <Section eyebrow="Explore Your Connectivity Options" title="Your Starting Point for Internet Connectivity">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-mute">
            <p>
              Internet service can feel like a maze of technologies, plan names and promotional offers. Total Tech Net
              exists to make that first step easier. We help you understand the types of internet available, think
              through what your household actually needs, and explore what may be worth checking at your address.
            </p>
            <p>
              Our assistance covers understanding available internet technologies, exploring residential connectivity
              options, learning about internet plans, new connection inquiries, and guidance through the service
              selection process.
            </p>
            <p>
              Service availability and pricing depend on the relevant provider and on your service location. We do not
              set provider prices, and we do not promise that any specific service is available at your address.
            </p>
          </div>
          <ul className="space-y-3">
            {["Understand available internet technologies", "Explore residential connectivity options", "Learn about internet plans", "Get help with new connection inquiries", "Be guided through the selection process"].map((x) => (
              <li key={x} className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3.5 text-[0.95rem]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-cyan" aria-hidden="true" />{x}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="alt" eyebrow="Internet Services" title="Explore Internet Connectivity Options" intro="Four common ways homes get online. Each card links to a detailed guide; availability depends on your address.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((s) => (
            <ServiceCard key={s.slug} icon={s.icon} title={s.title} description={s.card} href={`/services/${s.slug}/`} />
          ))}
        </div>
        <p className="mt-8 text-sm text-mute">
          Also see our guides to <Link className="text-brand-hi underline underline-offset-2" href="/services/new-internet-connections/">new internet connections</Link> and a{" "}
          <Link className="text-brand-hi underline underline-offset-2" href="/services/internet-options/">side-by-side comparison of connection types</Link>.
        </p>
      </Section>

      <Section className="relative overflow-hidden" eyebrow="Why Total Tech Net" title="A More Straightforward Way to Explore Internet Options">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {why.map(({ icon: I, t, d }) => (
            <div key={t} className="rounded-2xl border border-line bg-card p-6">
              <I className="h-6 w-6 text-cyan" aria-hidden="true" strokeWidth={1.7} />
              <h3 className="mt-4 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt" eyebrow="How It Works" title="Getting Started Is Simple">
        <ol className="grid gap-5 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="relative rounded-2xl border border-line bg-card p-6">
              <span className="font-display text-4xl font-extrabold text-brand/70">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{s.d}</p>
              {i < steps.length - 1 && <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-line md:block" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <div className="mt-8 max-w-3xl">
          <Disclosure variant="short" />
          <p className="mt-4 text-sm leading-relaxed text-mute">
            Final service agreements, installations, billing and technical support are handled by the relevant internet
            service provider unless Total Tech Net has a separate documented arrangement, which we will disclose to you.
          </p>
        </div>
      </Section>

      <Section eyebrow="Who We Help" title="Assistance for Real-Life Situations">
        <div className="grid gap-6 md:grid-cols-3">
          {who.map(({ img, icon: I, t, d }) => (
            <article key={t} className="overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-card to-bg2">
              <div className="relative h-44"><Image src={img} alt="" fill sizes="(min-width:768px) 33vw, 100vw" quality={60} className="object-cover" loading="lazy" /><div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" /></div>
              <div className="p-7 pt-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-bg text-brand-hi">
                <I className="h-6 w-6" aria-hidden="true" strokeWidth={1.7} />
              </div>
              <h3 className="mt-5 text-xl font-bold">{t}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{d}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CTABanner title="Ready to Explore Your Internet Options?" text="Speak with Total Tech Net and get assistance navigating available connectivity options." location="home_mid_banner" />

      <Section eyebrow="FAQ" title="Frequently Asked Questions" tone="alt">
        <div className="max-w-3xl"><FAQ items={homeFaqs} /></div>
      </Section>

      <section className="relative overflow-hidden py-20 text-center sm:py-28">
        <PhotoBg src="/images/datacenter.jpg" strength="strong" />
        <div className="container-x relative">
          <h2 className="mx-auto max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">Let&rsquo;s Find Your Next Connection.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mute">Let&rsquo;s get you connected. Call our team and tell us what you are looking for.</p>
          <div className="mt-8 flex justify-center"><PhoneCTA variant="large" label="Call" location="home_final_cta" /></div>
          <p className="mt-4 text-sm text-mute">Call us for assistance.</p>
        </div>
      </section>
    </>
  );
}
