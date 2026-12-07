import Link from "next/link";
import { LegalPage, legalMeta } from "@/components/LegalPage";
import { brand } from "@/config/brand";
import { contact } from "@/config/contact";
import { ManageCookies } from "@/components/CookieConsent";

export const metadata = legalMeta("Privacy Policy", "How Total Tech Net, operated by Total Tech Guard LLC, collects, uses and protects personal information, and the privacy rights available to you.", "/privacy-policy/");

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy/" intro={`This policy explains how ${brand.legalEntity}, doing business as ${brand.name}, handles personal information collected through ${brand.domain} and by phone.`}>
      <h2>1. Who we are</h2>
      <p>{brand.name} is an independent internet connectivity assistance business operated by {brand.legalEntity}, in the United States. We are not an internet service provider. For privacy questions, call {contact.phoneDisplay} or use our <Link href="/do-not-sell-or-share/">privacy request form</Link>. We do not currently list a dedicated privacy email address.</p>
      <h2>2. Information we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li><strong>Contact form:</strong> name, phone number, email address, ZIP code, service type of interest and any message you write.</li>
        <li><strong>Phone inquiries:</strong> when you call, we may collect your phone number, and the details you share about your location and internet needs. Calls may be recorded or monitored for quality and record-keeping where permitted by law, and we will tell you at the start of a call if so.</li>
        <li><strong>Privacy requests:</strong> information needed to verify and process your request.</li>
      </ul>
      <h3>Information collected automatically</h3>
      <ul>
        <li>IP address, browser type, device type, operating system, pages viewed, referring page and approximate location derived from IP address.</li>
        <li>Click-to-call and form interactions, if you have consented to analytics.</li>
        <li>Advertising click identifiers (for example, a Google Ads click ID), if you arrive from an ad and have consented to advertising measurement.</li>
      </ul>
      <h2>3. Cookies and similar technologies</h2>
      <p>We use essential storage to run the site and to remember your cookie choice. Non-essential analytics and advertising measurement technologies are used only if configured and only after you give permission through our cookie banner. You can change your choice any time: <ManageCookies />. We treat a browser&rsquo;s Global Privacy Control signal as a request to opt out of non-essential tracking, including sale or sharing of personal information.</p>
      <h2>4. How we use information</h2>
      <ul>
        <li>To respond to your inquiry and provide connectivity assistance.</li>
        <li>To help you explore options and, where you ask, to assist with a provider&rsquo;s enrollment or connection process.</li>
        <li>To operate, secure and improve the website and measure how our advertising performs.</li>
        <li>To comply with law, resolve disputes and prevent fraud or abuse.</li>
        <li>To contact you about your inquiry. We will not send you marketing messages without a lawful basis and, where required, your consent. Consent is never pre-checked.</li>
      </ul>
      <h2>5. How we share information</h2>
      <p>We do not sell your personal information for money. We share information only as follows:</p>
      <ul>
        <li><strong>Service providers</strong> that help us run the website, host forms, analyze traffic or handle communications, under obligations to protect the information.</li>
        <li><strong>Internet service providers or intermediaries</strong> when you ask us to assist with a connection inquiry and the information is needed to do so. Their own privacy policies govern their use.</li>
        <li><strong>Legal and safety reasons</strong> such as responding to lawful requests or protecting rights.</li>
        <li><strong>Business transfers</strong> if {brand.legalEntity} is involved in a merger, sale or reorganization.</li>
      </ul>
      <p>Advertising and analytics tools, if you consent to them, may be considered &ldquo;sharing&rdquo; for cross-context behavioral advertising under some state laws. You can opt out through the cookie banner, via Global Privacy Control, or on our <Link href="/do-not-sell-or-share/">Do Not Sell or Share page</Link>.</p>
      <h2>6. Data retention</h2>
      <p>We keep personal information only as long as needed for the purposes above, including to meet legal, accounting and dispute-resolution needs. When no longer needed, we delete or de-identify it. Retention periods vary by type of information and are set in our internal records policy.</p>
      <h2>7. Security</h2>
      <p>We use reasonable administrative, technical and organizational measures to protect personal information, including encrypted connections (HTTPS). No method of transmission or storage is completely secure, and we cannot guarantee absolute security. Please do not submit Social Security numbers, payment card numbers or provider account passwords to us.</p>
      <h2>8. Your privacy rights</h2>
      <p>Depending on where you live, you may have the right to: know what personal information we collect and how it is used; access a copy of it; correct inaccuracies; delete it; opt out of sale, sharing and targeted advertising; limit use of sensitive personal information (we do not use it for purposes that require this right); and not be discriminated against for exercising your rights.</p>
      <p>To make a request, use our <Link href="/do-not-sell-or-share/">privacy request form</Link> or call {contact.phoneDisplay}. We may need to verify your identity. You may use an authorized agent where state law allows. If we deny a request, you may be able to appeal by contacting us, and you may also contact your state attorney general.</p>
      <h2>9. California residents</h2>
      <p>Under the California Consumer Privacy Act as amended (CCPA/CPRA), California residents have the rights listed above. In the past 12 months we may have collected the categories of identifiers (such as name, phone, email, IP address), internet or network activity, geolocation (approximate) and commercial information (such as services of interest) described in Section 2, for the purposes in Section 4. We do not knowingly sell personal information for monetary value, and we do not knowingly sell or share personal information of consumers under 16. California&rsquo;s &ldquo;Shine the Light&rdquo; law allows California residents to request information about disclosures for third parties&rsquo; direct marketing; call us to request it.</p>
      <h2>10. Other U.S. states</h2>
      <p>Residents of other states with comprehensive privacy laws (such as Colorado, Connecticut, Virginia, Utah, Texas, Oregon and others) may have similar rights to access, correct, delete and opt out of targeted advertising, sale and certain profiling. We honor these rights as required by the law that applies to you. This policy does not claim that every such law applies to us; we apply these protections where they do.</p>
      <h2>11. Children</h2>
      <p>This website is not directed to children under 13 and we do not knowingly collect their personal information. If you believe a child has given us information, contact us and we will delete it.</p>
      <h2>12. Third-party links</h2>
      <p>The site may link to third-party websites, which have their own privacy practices that we do not control.</p>
      <h2>13. Changes to this policy</h2>
      <p>We may update this policy. The &ldquo;Last updated&rdquo; date reflects the latest version. Material changes will be posted on this page.</p>
      <h2>14. Contact</h2>
      <p>{brand.legalEntity}, {brand.country}. Phone: {contact.phoneDisplay}. {contact.mailingAddress ? `Mail: ${contact.mailingAddress}.` : ""}</p>
    </LegalPage>
  );
}
