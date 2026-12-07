"use client";
import { Phone } from "lucide-react";
import { contact } from "@/config/contact";
import { trackEvent } from "@/lib/tracking";

type Props = {
  label?: string;
  /** Where on the page the CTA lives, used for analytics. */
  location: string;
  variant?: "primary" | "ghost" | "large" | "inline";
  showNumber?: boolean;
  className?: string;
};

const styles = {
  primary:
    "bg-cta text-white hover:bg-[#1d4ed8] shadow-[0_8px_30px_-8px_rgba(52,133,255,0.65)] px-5 py-3 text-sm",
  ghost: "border border-line bg-card/60 text-ink hover:border-brand px-5 py-3 text-sm",
  large:
    "bg-cta text-white hover:bg-[#1d4ed8] shadow-[0_12px_40px_-10px_rgba(52,133,255,0.7)] px-8 py-4 text-lg sm:text-xl",
  inline: "text-brand-hi hover:text-white underline underline-offset-4 text-base",
} as const;

export function PhoneCTA({ label = "Call Now", location, variant = "primary", showNumber = true, className = "" }: Props) {
  return (
    <a
      href={contact.phoneHref}
      onClick={() => trackEvent("phone_call_click", { location })}
      aria-label={`${label}${showNumber ? ":" : ""} ${contact.phoneDisplay}`}
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-lg font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      <Phone className={variant === "large" ? "h-5 w-5" : "h-4 w-4"} aria-hidden="true" />
      <span>
        {label}
        {showNumber && <>: {contact.phoneDisplay}</>}
      </span>
    </a>
  );
}

/** Plain phone number link for body copy and footers. */
export function PhoneLink({ location, className = "" }: { location: string; className?: string }) {
  return (
    <a
      href={contact.phoneHref}
      onClick={() => trackEvent("phone_call_click", { location })}
      aria-label={`Call ${contact.phoneDisplay}`}
      className={`font-semibold text-brand-hi hover:text-white underline-offset-4 hover:underline ${className}`}
    >
      {contact.phoneDisplay}
    </a>
  );
}
