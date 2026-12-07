import Link from "next/link";
import { LegalPage, legalMeta } from "@/components/LegalPage";
import { brand } from "@/config/brand";
import { contact } from "@/config/contact";

export const metadata = legalMeta("Terms and Conditions", "Terms governing your use of totaltechnet.online, operated by Total Tech Guard LLC.", "/terms-and-conditions/");

export default function Page() {
  return (
    <LegalPage title="Terms and Conditions" path="/terms-and-conditions/" intro={`These terms govern your use of ${brand.domain}. By using the website you agree to them.`}>
      <h2>1. Who operates this website</h2>
      <p>This website is operated by {brand.legalEntity}, doing business as {brand.name} (&ldquo;we,&rdquo; &ldquo;us&rdquo;). Questions can be directed to us at {contact.phoneDisplay}.</p>
      <h2>2. Website use</h2>
      <p>You may use this website for lawful, personal, non-commercial purposes to learn about internet connectivity options and to contact us. You agree to provide accurate information when you contact us.</p>
      <h2>3. Independent business status</h2>
      <p>{brand.name} is an independent internet connectivity assistance business. We are not an internet service provider, telecommunications carrier, or the official customer service department of any third-party provider. See our <Link href="/independent-business-disclosure/">Independent Business Disclosure</Link>.</p>
      <h2>4. Nature of our assistance</h2>
      <p>We provide informational assistance to help you explore connectivity options and, where applicable, navigate next steps with a provider. We do not provide internet service, and we are not a party to your service agreement with any provider.</p>
      <h2>5. Third-party services</h2>
      <p>Providers are independent businesses. Their services, plans, installation, billing and support are governed by their own terms. We are not responsible for their acts, omissions or policies.</p>
      <h2>6. Pricing and availability</h2>
      <p>Pricing, promotions, speeds, eligibility and availability are determined by providers and vary by location and time. Information on this website is not an offer or a guarantee. We do not guarantee that any service is available at your address.</p>
      <h2>7. Communications</h2>
      <p>If you submit your contact information, you agree that we may contact you about your inquiry as described in our <Link href="/privacy-policy/">Privacy Policy</Link>. You may ask us to stop at any time.</p>
      <h2>8. Acceptable use</h2>
      <p>You agree not to: misuse the website or attempt to disrupt it; attempt unauthorized access; submit false, misleading or unlawful content; use automated tools to scrape or overload the site; or use the site in a way that infringes others&rsquo; rights.</p>
      <h2>9. Intellectual property</h2>
      <p>The website&rsquo;s text, design, logo and original graphics belong to {brand.legalEntity} or its licensors and are protected by law. Third-party names and marks belong to their owners. You may not copy or reuse our content without permission, except for personal, non-commercial reference.</p>
      <h2>10. Disclaimers</h2>
      <p>The website and its content are provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties of any kind, to the fullest extent permitted by law. See our <Link href="/disclaimer/">Disclaimer</Link>.</p>
      <h2>11. Limitation of liability</h2>
      <p>To the fullest extent permitted by law, {brand.legalEntity} and its members, managers, employees and agents will not be liable for indirect, incidental, special, consequential or punitive damages, or for loss of data, profits or opportunities, arising from your use of the website or from any third-party provider&rsquo;s services. Some jurisdictions do not allow certain limitations, so some of the above may not apply to you.</p>
      <h2>12. Changes to these terms</h2>
      <p>We may update these terms from time to time. The &ldquo;Last updated&rdquo; date above shows when they last changed. Continued use after an update means you accept the revised terms.</p>
      <h2>13. Governing law</h2>
      <p>These terms are governed by the laws of {brand.governingState ? `the State of ${brand.governingState}` : "[GOVERNING STATE — to be completed based on Total Tech Guard LLC's state of formation/principal place of business]"}, without regard to conflict-of-law rules. {brand.governingState ? "" : "This placeholder must be completed before launch."}</p>
      <h2>14. Contact</h2>
      <p>To reach us, call {contact.phoneDisplay} or use the <Link href="/contact/">Contact page</Link>.</p>
    </LegalPage>
  );
}
