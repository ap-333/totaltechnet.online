import Link from "next/link";
import { LegalPage, legalMeta } from "@/components/LegalPage";
import { PrivacyRequestForm } from "@/components/PrivacyRequestForm";
import { ManageCookies } from "@/components/CookieConsent";
import { brand } from "@/config/brand";
import { contact } from "@/config/contact";

export const metadata = legalMeta("Do Not Sell or Share My Information", "Submit a privacy request or opt out of the sale or sharing of personal information with Total Tech Net.", "/do-not-sell-or-share/");

export default function Page() {
  return (
    <LegalPage title="Do Not Sell or Share My Personal Information" path="/do-not-sell-or-share/" intro="Use this page to exercise your privacy rights, including opting out of the sale or sharing of your personal information.">
      <h2>Our practices</h2>
      <p>{brand.name} does not sell personal information for money. Some state laws define &ldquo;sharing&rdquo; broadly to include certain advertising and analytics tools that process data for cross-context behavioral advertising. We use such tools <strong>only if configured and only after you consent</strong>, and you can opt out at any time.</p>
      <h2>Ways to opt out</h2>
      <ul>
        <li><strong>Cookie preferences:</strong> <ManageCookies /> and turn off analytics and advertising measurement.</li>
        <li><strong>Global Privacy Control (GPC):</strong> if your browser or extension sends a GPC signal, we treat it as a valid request to opt out of sale/sharing and targeted advertising on that browser.</li>
        <li><strong>Request form:</strong> use the form below to opt out of sale or sharing tied to information we hold about you, such as a phone number or email address.</li>
        <li><strong>Phone:</strong> call {contact.phoneDisplay}.</li>
      </ul>
      <h2>Your other rights</h2>
      <p>You may also request to know, access, correct or delete personal information, as described in our <Link href="/privacy-policy/">Privacy Policy</Link>. We will not discriminate against you for exercising your rights.</p>
      <h2>Submit a request</h2>
      <PrivacyRequestForm />
      <p>Note: we may need to verify your identity before acting on a request. If online submission is unavailable, the form will say so and nothing will be sent. Please call instead.</p>
    </LegalPage>
  );
}
