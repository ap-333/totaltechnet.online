import Link from "next/link";
import { LegalPage, legalMeta } from "@/components/LegalPage";
import { brand } from "@/config/brand";

export const metadata = legalMeta("Advertiser Disclosure", "How Total Tech Net, operated by Total Tech Guard LLC, operates independently and may be compensated for qualifying referrals.", "/advertiser-disclosure/");

export default function Page() {
  return (
    <LegalPage title="Advertiser Disclosure" path="/advertiser-disclosure/" intro="We want you to understand how this website and our business work, including how we may be compensated.">
      <h2>Who we are</h2>
      <p>{brand.name} is operated by {brand.legalEntity}. We operate independently. We are not an internet service provider, and we do not own or operate third-party internet infrastructure.</p>
      <h2>What this website does</h2>
      <p>This website may facilitate inquiries related to internet services. When you contact us, we may discuss connectivity options with you and, where applicable, help you with the next steps of a relevant provider&rsquo;s enrollment or connection process.</p>
      <h2>How we may be compensated</h2>
      <p>{brand.legalEntity} may receive compensation from third-party providers or intermediaries for qualifying referrals, enrollments or transactions where such arrangements apply. Whether a particular arrangement exists, and the amount of any compensation, may vary by provider, by location and over time.</p>
      <p>Compensation may influence which options we are able to discuss with you, because we can only assist with enrollment where a relationship or process exists. It does not change the price you pay a provider. We do not represent that the options we discuss are the only options available, or that they are the lowest priced or best for every customer.</p>
      <p>If you ask us whether we expect to be compensated for a specific referral, we will answer you honestly.</p>
      <h2>Third-party providers are independent</h2>
      <ul>
        <li>Internet providers are independent businesses and are not owned or controlled by {brand.name} or {brand.legalEntity}.</li>
        <li>Pricing, availability, eligibility, equipment, installation and service terms are determined by the relevant provider and may change without notice.</li>
        <li>Provider names, where mentioned, are used descriptively. Their brands and trademarks belong to their respective owners, and mentioning them does not imply affiliation or endorsement.</li>
      </ul>
      <h2>What you should do</h2>
      <p>Please verify all pricing, fees, contract terms, speeds and availability directly with the provider before you enroll. Read the provider&rsquo;s service agreement and any promotional terms.</p>
      <h2>Related pages</h2>
      <p>See our <Link href="/independent-business-disclosure/">Independent Business Disclosure</Link>, <Link href="/contact-support-disclosure/">Contact &amp; Support Disclosure</Link> and <Link href="/disclaimer/">Disclaimer</Link>.</p>
    </LegalPage>
  );
}
