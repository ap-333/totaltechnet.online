# Total Tech Net — totaltechnet.online

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Lucide. Operated by Total Tech Guard LLC. Phone: (888) 693-1618.

## Run
```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
npm run build                # static site in ./out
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

## Deploy — GitHub Pages (static export)
The site is a static export (`output: "export"`) built and published by `.github/workflows/pages.yml` on every push to `main`.
1. Repo **Settings → Pages → Source: GitHub Actions** (one-time).
2. Repo **Settings → Secrets and variables → Actions → Variables**: add the `NEXT_PUBLIC_*` values from `.env.example` (all optional).
3. Custom domain: `public/CNAME` is `totaltechnet.online`. Point DNS to GitHub Pages (apex A records `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`, plus `www` CNAME to `ap-333.github.io`), then tick **Enforce HTTPS**.
4. Forms: with no server, forms POST from the browser to `NEXT_PUBLIC_FORM_ENDPOINT` (e.g. a Formspree form URL). Unset = forms honestly say nothing was sent.
Note: GitHub Pages cannot set HTTP response headers, so the CSP is delivered via a `<meta>` tag; HSTS comes from GitHub's "Enforce HTTPS".

## Image credits (all CC0 / public domain, from Wikimedia Commons)
In `public/images/`: `datacenter.jpg` (Rsparks3), `house.jpg` (CityLimitsJunction), `install.jpg` (Syced), `switch.jpg` (Profpcde), `tower.jpg` (Wikideas1). Attribution is not required but is listed here for provenance.

## SEO & production checklist (completed)
- Unique title (<=60 chars) + description per page, canonical, Open Graph + Twitter (static `public/og-image.png`), breadcrumbs, FAQ/Organization/WebSite/Breadcrumb JSON-LD (no ratings/reviews).
- `sitemap.xml`, `robots.txt` (blocks `/api/`), `manifest.webmanifest`, favicon.ico/svg, apple + 192/512 icons.
- Security: CSP via meta tag (allows Google tag domains), HTTPS enforced by GitHub Pages.
- Images pre-compressed in `public/images` (static export, `next/image` unoptimized). Lighthouse (local prod build): 99-100 across Performance/Accessibility/Best Practices/SEO on 6 sampled pages.
- Logo/design source files live in `design/` (not deployed).

### Do after deploy
1. Set env vars (see `.env.example`), incl. `NEXT_PUBLIC_GSC_VERIFICATION`.
2. Add the property in Google Search Console, submit `https://totaltechnet.online/sitemap.xml`.
3. Test the CSP with your real GTM/GA4/Ads IDs (add any extra Google domains your tags need to `next.config.ts`).
4. Re-run Lighthouse on the live URL (CDN results differ from local).
5. Fill the Terms governing-law placeholder; have counsel review legal pages.
