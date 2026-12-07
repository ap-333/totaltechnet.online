import { buildMetadata } from "@/lib/seo";
import { brand } from "@/config/brand";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { CTABanner } from "@/components/CTABanner";
import { Disclosure } from "@/components/Disclosure";

export const metadata = buildMetadata({
  title: "About Our Independent Assistance",
  description:
    "Total Tech Net, operated by Total Tech Guard LLC, helps consumers navigate internet connectivity options through accessible, independent assistance.",
  path: "/about-us/",
});

const blocks = [
  { t: "Who We Are", p: [`${brand.name} is an independent internet connectivity assistance business operated by ${brand.legalEntity}. We are a team that talks with people about their internet needs and helps them explore what may be available where they live.`, "We are not an internet service provider. We do not own or operate internet infrastructure, and we are not the official support department of any provider."] },
  { t: "What We Do", p: ["We help consumers understand fiber, cable, wireless home internet and broadband options, explore residential plans, and navigate inquiries about new internet connections.", "Where applicable, we assist with the next steps of the appropriate provider's enrollment or connection process. Plans, pricing, availability and service terms are set by those providers."] },
  { t: "Our Approach", p: ["We start by listening: where you are, how many people and devices are online, and what you want from your connection. Then we help you explore the options that may be worth checking.", "We explain things in plain English, we do not pressure, and we do not promise results that depend on third parties."] },
  { t: "Our Commitment to Transparency", p: ["We say clearly who we are and what we are not. We do not claim to be your provider, we do not use provider logos to suggest affiliation, and we do not promise specific speeds, prices or savings.", "Where we may receive compensation for qualifying referrals or enrollments, our Advertiser Disclosure explains it. You can read our Independent Business Disclosure for more on how we operate."] },
  { t: "How We Help Customers", p: ["Call us, share your situation, and we will help you think through connection types, questions to ask, and next steps. If your issue is with an existing account, such as billing, an outage or cancellation, your provider is the right place to go and we will say so.", "You always make the final decision, and any service agreement is between you and the provider you choose."] },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About Us", path: "/about-us/" }]}
        eyebrow="About Us"
        title="Making Internet Connectivity Easier to Navigate"
        image="/images/switch.jpg"
        intro="Internet connectivity is an essential part of modern life. Finding suitable service options should be straightforward. Total Tech Net was established to help consumers navigate available connectivity possibilities through accessible, independent assistance."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {blocks.map((b) => (
            <article key={b.t} className="rounded-2xl border border-line bg-card p-7">
              <h2 className="text-2xl font-extrabold">{b.t}</h2>
              <div className="mt-3 space-y-3 text-[0.97rem] leading-relaxed text-mute">{b.p.map((x) => <p key={x}>{x}</p>)}</div>
            </article>
          ))}
        </div>
        <Disclosure className="mt-8" />
      </Section>
      <CTABanner title="Let's Get You Connected." text="Talk with our team about your internet connectivity needs." location="about_banner" />
    </>
  );
}
