# Total Tech Net — totaltechnet.online

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Lucide. Operated by Total Tech Guard LLC. Phone: (888) 693-1618.

## Run
```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where things live
- `src/config/contact.ts` — the ONLY place the phone number lives (`tel:+18886931618`)
- `src/config/brand.ts` — names, taglines, disclosure text, governing-state placeholder
- `src/config/analytics.ts` — GTM / GA4 / Google Ads IDs (env-driven, blank by default)
- `src/content/services.ts`, `faqs.ts` — all service-page and FAQ copy
- `src/lib/tracking.ts` — consent-gated events: `phone_call_click`, `contact_form_submit`, `service_page_view`, `primary_cta_click`

## Configuration still needed (see `.env.example`)
| Item | Notes |
|---|---|
| `NEXT_PUBLIC_GTM_ID` / `GA4_ID` / `GADS_ID` / `GADS_CALL_LABEL` / `GADS_FORM_LABEL` | Nothing loads until set AND visitor consents |
| `FORM_WEBHOOK_URL` | Without it, both forms truthfully say nothing was sent and direct people to call |
| `NEXT_PUBLIC_BUSINESS_EMAIL` + `NEXT_PUBLIC_EMAIL_ACTIVE=true` | Email is hidden until mailbox exists |
| `NEXT_PUBLIC_GOVERNING_STATE` | Terms §13 shows a visible placeholder until set |
| `NEXT_PUBLIC_MAILING_ADDRESS` | Optional; shown only if set |
| Legal review | Have counsel review Privacy Policy/Terms; confirm compensation language in Advertiser Disclosure matches real agreements |

## Deploy (Vercel recommended)
1. Push to Git, import in Vercel, framework auto-detected.
2. Add env vars above. 3. Attach domain `totaltechnet.online`.
Any Node host works: `npm run build && npm start`. (API routes require a Node runtime, so no static export.)
Sitemap: `/sitemap.xml` · Robots: `/robots.txt` — submit to Search Console.

## Image credits (all CC0 / public domain, from Wikimedia Commons)
In `public/images/`: `datacenter.jpg` (Rsparks3), `house.jpg` (CityLimitsJunction), `install.jpg` (Syced), `switch.jpg` (Profpcde), `tower.jpg` (Wikideas1). Attribution is not required but is listed here for provenance.

## SEO & production checklist (completed)
- Unique title (<=60 chars) + description per page, canonical, Open Graph + Twitter (static `public/og-image.png`), breadcrumbs, FAQ/Organization/WebSite/Breadcrumb JSON-LD (no ratings/reviews).
- `sitemap.xml`, `robots.txt` (blocks `/api/`), `manifest.webmanifest`, favicon.ico/svg, apple + 192/512 icons.
- Security headers: HSTS, CSP (allows Google tag domains only), Permissions-Policy, nosniff, frame protection.
- Images via `next/image` (AVIF/WebP), `sharp` installed. Lighthouse (local prod build): 99-100 across Performance/Accessibility/Best Practices/SEO on 6 sampled pages.
- Logo/design source files live in `design/` (not deployed).

### Do after deploy
1. Set env vars (see `.env.example`), incl. `NEXT_PUBLIC_GSC_VERIFICATION`.
2. Add the property in Google Search Console, submit `https://totaltechnet.online/sitemap.xml`.
3. Test the CSP with your real GTM/GA4/Ads IDs (add any extra Google domains your tags need to `next.config.ts`).
4. Re-run Lighthouse on the live URL (CDN results differ from local).
5. Fill the Terms governing-law placeholder; have counsel review legal pages.
