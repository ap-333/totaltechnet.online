import { Phone, Building2, Mail, Info } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { brand } from "@/config/brand";
import { contact } from "@/config/contact";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { PhoneCTA } from "@/components/PhoneCTA";
import { ContactForm } from "@/components/ContactForm";
import { Disclosure } from "@/components/Disclosure";

export const metadata = buildMetadata({
  title: `Contact Us — Call ${contact.phoneDisplay}`,
  description: "Call Total Tech Net for independent internet connectivity assistance, or send an inquiry through our contact form.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact/" }]}
        eyebrow="Contact"
        title="Get in Touch With Total Tech Net"
        intro="The fastest way to reach us is by phone. Prefer to write? Use the form below."
        cta={false}
        image="/images/house.jpg"
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-brand/40 bg-gradient-to-br from-[#10203a] to-card p-7 shadow-soft">
              <Phone className="h-6 w-6 text-cyan" aria-hidden="true" />
              <h2 className="mt-3 text-2xl font-extrabold">Call Us</h2>
              <p className="mt-2 text-mute">Speak directly with our team about your internet connectivity needs. {contact.hoursNote}</p>
              <PhoneCTA variant="large" label="Call" location="contact_phone_card" className="mt-6 w-full !px-4 !text-lg" />
            </div>
            <div className="rounded-2xl border border-line bg-card p-7">
              <h2 className="flex items-center gap-2 text-lg font-bold"><Building2 className="h-5 w-5 text-cyan" aria-hidden="true" /> Business Information</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div><dt className="text-mute">Business name</dt><dd className="font-semibold">{brand.name}</dd></div>
                <div><dt className="text-mute">Parent legal entity</dt><dd className="font-semibold">{brand.legalEntity}</dd></div>
                <div><dt className="text-mute">Country</dt><dd className="font-semibold">{brand.country}</dd></div>
                {contact.mailingAddress && <div><dt className="text-mute">Mailing address</dt><dd className="font-semibold">{contact.mailingAddress}</dd></div>}
              </dl>
            </div>
            <div className="rounded-2xl border border-line bg-card p-7">
              <h2 className="flex items-center gap-2 text-lg font-bold"><Mail className="h-5 w-5 text-cyan" aria-hidden="true" /> Email</h2>
              {contact.emailActive ? (
                <p className="mt-3 text-sm"><a className="font-semibold text-brand-hi underline underline-offset-2" href={`mailto:${contact.email}`}>{contact.email}</a></p>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-mute">Email contact is not yet active. Please call or use the form for now.</p>
              )}
            </div>
            <div className="rounded-2xl border border-line bg-card p-7">
              <h2 className="flex items-center gap-2 text-lg font-bold"><Info className="h-5 w-5 text-cyan" aria-hidden="true" /> General Inquiries</h2>
              <p className="mt-3 text-sm leading-relaxed text-mute">
                We can help with questions about internet connection types, exploring options at a new or current address, and next steps for a
                new connection. For billing, technical support, outages or cancellations on an existing account, please contact your internet
                service provider directly.
              </p>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-extrabold">Send an Inquiry</h2>
            <ContactForm />
            <p className="mt-4 text-xs leading-relaxed text-mute">
              Please do not include sensitive information such as Social Security numbers, payment card numbers or account passwords in this form.
            </p>
          </div>
        </div>
        <Disclosure variant="support" className="mt-10" />
      </Section>
    </>
  );
}
