/** Tracking IDs — all optional. Nothing loads without an ID AND visitor consent. */
export const analytics = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-WLV3SZH8",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID?.trim() || "",
  adsId: process.env.NEXT_PUBLIC_GADS_ID?.trim() || "",
  adsCallLabel: process.env.NEXT_PUBLIC_GADS_CALL_LABEL?.trim() || "",
  adsFormLabel: process.env.NEXT_PUBLIC_GADS_FORM_LABEL?.trim() || "",
} as const;

export const consentStorageKey = "ttn_consent_v1";
