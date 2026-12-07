export const brand = {
  name: "Total Tech Net",
  nameCaps: "TOTAL TECH NET",
  legalEntity: "Total Tech Guard LLC",
  domain: "totaltechnet.online",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://totaltechnet.online").replace(/\/$/, ""),
  tagline: "Better Internet. More Choices.",
  supporting: "Your Connection to Better Internet Options.",
  year: 2026,
  lastUpdated: "December 7, 2026",
  country: "United States",
  /** Placeholders to be completed from the LLC's actual records. */
  governingState: process.env.NEXT_PUBLIC_GOVERNING_STATE?.trim() || "",
  disclosureShort:
    "Independent internet connectivity assistance. We are not an internet service provider.",
  disclosureFull:
    "Total Tech Net is an independent internet connectivity assistance business operated by Total Tech Guard LLC. We are not an internet service provider and are not affiliated with, endorsed by, or sponsored by any third-party internet service provider unless expressly stated.",
  supportDisclosure:
    "Total Tech Net provides independent connectivity assistance and is not the official customer support department of any internet service provider. Customers seeking account-specific billing, technical support, outage resolution or cancellation assistance should contact their respective internet service provider directly.",
} as const;
