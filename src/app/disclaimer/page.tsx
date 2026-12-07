import Link from "next/link";
import { LegalPage, legalMeta } from "@/components/LegalPage";
import { brand } from "@/config/brand";

export const metadata = legalMeta("Disclaimer", "General information, speed, availability, pricing and third-party service disclaimers for totaltechnet.online.", "/disclaimer/");

export default function Page() {
  return (
    <LegalPage title="Disclaimer" path="/disclaimer/">
      <h2>General information</h2>
      <p>The content on this website is provided for general informational purposes only. It is not legal, financial, technical or professional advice. Although we aim to keep information accurate and current, we make no warranty that it is complete or up to date.</p>
      <h2>Internet speeds</h2>
      <p>Speeds, where referenced, are described in general terms. Actual speeds depend on the provider, plan, technology, your equipment, your Wi-Fi setup, network congestion and other factors. Advertised speeds are typically maximums, and we do not guarantee any particular speed or performance.</p>
      <h2>Availability</h2>
      <p>Service availability depends on the provider and your exact address and can change at any time. Discussing a service type with us is not a guarantee that it is available to you.</p>
      <h2>Pricing</h2>
      <p>Prices, promotions, fees and contract terms are set by providers and may change without notice. We do not set provider pricing and do not guarantee savings. Verify all pricing and terms with the provider before enrolling.</p>
      <h2>Third-party services</h2>
      <p>Internet services are provided by independent third parties. {brand.name} is not responsible for their services, billing, installation, outages or policies. Provider names and trademarks belong to their respective owners.</p>
      <h2>No guaranteed outcomes</h2>
      <p>We cannot guarantee that an inquiry will result in service, approval, installation by a particular date, or any specific outcome.</p>
      <h2>No implied endorsements</h2>
      <p>Mentions of any technology, provider or product do not constitute an endorsement and do not imply any affiliation with {brand.name} or {brand.legalEntity}.</p>
      <p>See also our <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link> and <Link href="/independent-business-disclosure/">Independent Business Disclosure</Link>.</p>
    </LegalPage>
  );
}
