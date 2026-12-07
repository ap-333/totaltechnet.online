import Link from "next/link";
import { LegalPage, legalMeta } from "@/components/LegalPage";
import { brand } from "@/config/brand";

export const metadata = legalMeta("Contact & Support Disclosure", "Total Tech Net is not any internet provider's official customer support. Contact your provider for billing, outage and technical support.", "/contact-support-disclosure/");

export default function Page() {
  return (
    <LegalPage title="Contact & Support Disclosure" path="/contact-support-disclosure/">
      <p><strong>{brand.supportDisclosure}</strong></p>
      <h2>What we can help with</h2>
      <ul>
        <li>Understanding internet connection types</li>
        <li>Exploring connectivity options for a home address</li>
        <li>Questions about setting up a new internet connection</li>
        <li>Next steps in a provider&rsquo;s enrollment process, where applicable</li>
      </ul>
      <h2>What we cannot help with</h2>
      <ul>
        <li>Billing questions or disputes on an existing provider account</li>
        <li>Technical troubleshooting, equipment problems or outages</li>
        <li>Cancellations, upgrades or changes to an account we do not manage</li>
        <li>Account login or password recovery for any provider</li>
      </ul>
      <p>Please find the customer service contact information on your provider&rsquo;s bill or official website. Do not share your provider account passwords with us.</p>
      <p>See also our <Link href="/independent-business-disclosure/">Independent Business Disclosure</Link>.</p>
    </LegalPage>
  );
}
