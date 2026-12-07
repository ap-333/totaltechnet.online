import Link from "next/link";
import { LegalPage, legalMeta } from "@/components/LegalPage";
import { brand } from "@/config/brand";

export const metadata = legalMeta("Independent Business Disclosure", "Total Tech Net is an independent internet connectivity assistance business operated by Total Tech Guard LLC. We are not an internet service provider.", "/independent-business-disclosure/");

export default function Page() {
  return (
    <LegalPage title="Independent Business Disclosure" path="/independent-business-disclosure/">
      <p><strong>{brand.name} is an independent internet connectivity assistance business operated by {brand.legalEntity}. We are not an internet service provider, telecommunications carrier, or official customer service department of any third-party internet company.</strong></p>
      <h2>Independent operation</h2>
      <p>{brand.name} is independently owned and operated. We are not a subsidiary, division, agent or representative of any internet service provider, and we do not hold ourselves out as such unless a relationship is expressly stated.</p>
      <h2>What that means for you</h2>
      <ul>
        <li>We do not own or operate networks, towers, cables or other internet infrastructure.</li>
        <li>We do not deliver internet service. The provider you choose does.</li>
        <li>Service agreements are between you and the applicable provider unless we expressly disclose otherwise.</li>
        <li>Installation, billing, equipment and technical support are handled by the provider unless we have a separate documented arrangement that we disclose to you.</li>
      </ul>
      <h2>References to third-party providers</h2>
      <p>We may mention third-party provider names where appropriate to describe types of service or what is available. Such references are descriptive only. They do not establish ownership, partnership, authorization or affiliation, and do not imply endorsement by or of any provider.</p>
      <p>All provider names, logos and trademarks belong to their respective owners. We do not use third-party logos on this website.</p>
      <h2>Not account support</h2>
      <p>If you need help with billing, an outage, technical troubleshooting, or cancelling an existing service, contact your provider directly. We cannot access your provider account. See the <Link href="/contact-support-disclosure/">Contact &amp; Support Disclosure</Link>.</p>
      <h2>Compensation</h2>
      <p>We may be compensated for qualifying referrals. Read the <Link href="/advertiser-disclosure/">Advertiser Disclosure</Link> for details.</p>
    </LegalPage>
  );
}
