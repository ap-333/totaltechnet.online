import Link from "next/link";
import { Logo } from "./Logo";
import { PhoneLink } from "./PhoneCTA";
import { brand } from "@/config/brand";
import { contact } from "@/config/contact";
import { footerServices, legalNav, mainNav } from "@/config/nav";
import { ManageCookies } from "./CookieConsent";

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#060a13] pb-24 md:pb-0">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
            Independent internet connectivity assistance. We help people explore fiber, cable, wireless and broadband
            options and navigate the path to a new connection.
          </p>
          <p className="mt-4 text-sm font-medium text-ink">{brand.tagline}</p>
        </div>
        <FooterCol title="Quick Links">
          {mainNav.map((n) => (
            <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>
          ))}
        </FooterCol>
        <FooterCol title="Internet Services">
          {footerServices.map((n) => (
            <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>
          ))}
        </FooterCol>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-ink">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-mute">
            <li>{brand.name}</li>
            <li>Operated by {brand.legalEntity}</li>
            <li>{brand.country}</li>
            <li>Phone: <PhoneLink location="footer" /></li>
            <li>{contact.emailActive ? <>Email: <a className="text-brand-hi hover:text-white" href={`mailto:${contact.email}`}>{contact.email}</a></> : <>{contact.hoursNote}</>}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x py-8">
          <h2 className="text-sm font-bold uppercase tracking-wider text-ink">Legal</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute">
            {legalNav.map((n) => (
              <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>
            ))}
            <li><ManageCookies /></li>
          </ul>
          <p className="mt-6 max-w-4xl text-xs leading-relaxed text-mute">{brand.disclosureFull}</p>
          <p className="mt-4 text-xs text-mute">© {brand.year} {brand.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-wider text-ink">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm text-mute">{children}</ul>
    </div>
  );
}
