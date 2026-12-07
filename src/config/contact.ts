/**
 * Single source of truth for every phone/email reference on the site.
 * Never hardcode the number anywhere else — import from here.
 */
const emailAddress = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "support@totaltechnet.online";

export const contact = {
  phoneDisplay: "(888) 693-1618",
  phoneE164: "+18886931618",
  phoneHref: "tel:+18886931618",
  /** Spoken form for screen readers */
  phoneSpoken: "8 8 8, 6 9 3, 1 6 1 8",
  email: emailAddress,
  /**
   * Email is a configurable placeholder. It is only presented as a working
   * contact method once NEXT_PUBLIC_EMAIL_ACTIVE=true (i.e., mailbox hosting is configured).
   */
  emailActive: process.env.NEXT_PUBLIC_EMAIL_ACTIVE === "true",
  /** Operating hours were not supplied, so none are displayed. */
  hoursNote: "Call us for assistance.",
  mailingAddress: process.env.NEXT_PUBLIC_MAILING_ADDRESS?.trim() || "",
} as const;
