import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { CTABanner } from "@/components/CTABanner";
import { Disclosure } from "@/components/Disclosure";

export const metadata = buildMetadata({
  title: "Internet Services: Fiber, Cable, Wireless",
  description:
    "Explore fiber, cable, wireless home internet and high-speed broadband options, plus help with new internet connections, from Total Tech Net.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Internet Services", path: "/services/" }]}
        eyebrow="Internet Services"
        title="Explore Your Connectivity Options"
        image="/images/install.jpg"
        intro="From fiber to wireless, every connection type has its own strengths. Learn how each works, then talk with our team about what may be worth exploring where you live."
      />
      <Section>
        <h2 className="sr-only">Internet connection types</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} icon={s.icon} title={s.title} description={s.card} href={`/services/${s.slug}/`} />
          ))}
        </div>
        <Disclosure className="mt-10" />
      </Section>
      <CTABanner title="Not Sure Where to Start?" text="Call and tell us about your home and how you use the internet. We will help you explore from there." location="services_index_banner" />
    </>
  );
}
