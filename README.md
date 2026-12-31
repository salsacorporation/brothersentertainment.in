# Brothers Entertainment — Corporate Website

Production website for **Brothers Entertainment**, a creative production and event management
company. Live at **https://brothersentertainment.in** (GitHub Pages, custom domain via Cloudflare DNS).

## Technology

- [Astro](https://astro.build) 5 with static output (`output: 'static'`, `trailingSlash: 'always'`)
- Plain CSS with custom properties (`src/styles/global.css`, `components.css`, `sections.css`)
- Vanilla JavaScript for interactions (`src/scripts/main.js`) — no frontend framework
- Self-hosted WOFF2 fonts: Manrope and Plus Jakarta Sans (SIL Open Font License, licence files in `public/fonts/`)
- No backend, no database, no cookies, no analytics

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server at http://localhost:4321 |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the built `dist/` locally at http://localhost:4321 |
| `npm run check` | Run Astro's type check |
| `npm run images` | Rebuild responsive image variants from `private/work/` masters (needs Pillow) |
| `npm run qa` | Browser QA of key pages at 3 widths (needs `python3 -m playwright`) |
| `npm run qa:full` | Browser QA of all 52 pages x 18 widths plus contact/privacy/reduced-motion regression tests |
| `python3 scripts/check-static.py dist` | Static validation of the build (links, assets, titles, descriptions, canonicals, sitemap) |

## Project structure

```
src/
  components/      Header, Footer, Breadcrumbs, Faq, ProjectCard, CTABand
  data/            All editable content
    site.ts            Company name, phone, email, offices, nav, policy links
    services/
      types.ts         Types and image constants
      categories.ts    The 4 primary service pages
      film-production-a.ts / film-production-b.ts
      event-services.ts
      branding-marketing-a.ts / branding-marketing-b.ts
      product-launches-a.ts / product-launches-b.ts
      index.ts         Combines everything, lookup helpers
    projects.ts    Portfolio projects and portfolio categories
    faqs.ts        FAQ groups (FAQ page + homepage selection)
    process.ts     General workflow and per-service process tracks
    clients.ts     Organisations featured in documented work
  layouts/         BaseLayout (SEO, header/footer), PolicyLayout
  lib/             schema.ts (JSON-LD builders), routes.ts (sitemap routes)
  pages/           One file per page / dynamic route
  scripts/main.js  Menus, dropdowns, filters, lightbox, FAQ, contact composer
  styles/          Design tokens and component CSS
public/
  fonts/           Self-hosted WOFF2 + licences
  images/          brand/, projects/, services/, general/
  favicon/         Favicons, app icons
  robots.txt, site.webmanifest
scripts/qa.py      Local Playwright QA crawl (python3 scripts/qa.py http://127.0.0.1:4321)
.github/workflows/deploy.yml   GitHub Pages deployment
```

## How to update content

### Company information (phone, email, offices)
Edit `src/data/site.ts`. The header, footer, contact page, policies and structured data all read from it.

### Add or edit a service
- Primary category: `src/data/services/categories.ts`
- Detailed service: add an entry to the matching file in `src/data/services/` (e.g.
  `film-production-b.ts`). Each entry has `slug`, `category`, `title`, `h1`, `short`, `metaTitle`,
  `metaDescription`, `image`, `imageAlt`, `intro[]`, `includes[]`, `applications[]`, `approach[]`,
  `workflow[]`, `deliverables[]`, `related[]`, `faqs[]` and `projectSlugs[]`.
- The page `/services/<slug>/`, the mega menu, the HTML sitemap and `sitemap.xml` update automatically.

### Add or edit a portfolio project
Edit `src/data/projects.ts`.
- `categories` picks the filter buttons and category pages (`films`, `corporate-films`, `documentaries`,
  `events`, `live-streaming`, `animation`, `photography`, `digital-marketing`).
- Add `image` only when you have a real photograph of that work.
- Set `page: true` to create a project detail page at `/portfolio/work/<slug>/` (currently only for
  projects with an original photograph).

### Replace or add images
Put files in `public/images/...` and reference them by absolute path (e.g. `/images/services/film-set.jpg`).
Project cards use 16:10 (1200×750) images. Illustrative service photos are AI-generated stock-style images;
project photos are cropped from the original company profile.

### Update policy pages
Each policy is a page in `src/pages/` (e.g. `privacy-policy.astro`) using `src/layouts/PolicyLayout.astro`.
Change the `updated` prop date when content changes. Keep the text accurate to what the site actually does
(it sets no cookies, has no analytics, and the contact form only composes a mailto link).

### Update FAQs
Edit `src/data/faqs.ts` (`faqGroups` for the FAQ page, `homepageFaqs` for the homepage). The FAQ schema is
generated from the same data.

## Deployment

- The site is deployed automatically to **GitHub Pages** by `.github/workflows/deploy.yml` on every push to
  `main`, using the official `actions/configure-pages`, `actions/upload-pages-artifact` and
  `actions/deploy-pages` actions.
- Repository Settings → Pages: Source = **GitHub Actions**, Custom domain = `brothersentertainment.in`,
  Enforce HTTPS = on.
- DNS is managed in Cloudflare: four apex `A` records to GitHub Pages IPs (DNS-only), `www` `CNAME` to
  `<account>.github.io` (DNS-only). No email records were touched.
- `astro.config.mjs` sets `site: 'https://brothersentertainment.in'`; asset paths are root-relative, so the
  site must be served at the domain root (which the custom domain provides).

### If a deployment fails
1. Open the repository's **Actions** tab and read the failing step's log.
2. Check that `npm ci` works locally (the `package-lock.json` must be committed).
3. Check `npm run build` locally; fix the source error and push again.
4. If the deploy job fails at `configure-pages`/`deploy-pages`, confirm Settings → Pages → Source is
   “GitHub Actions” and that Pages is enabled for the repository.
5. If the custom domain shows a certificate error, wait for GitHub to finish provisioning HTTPS and confirm
   the DNS records are set to DNS-only (not proxied) in Cloudflare.

## Accessibility and performance notes

- Skip link, keyboard-operated menus, lightbox, tabs and accordions, visible focus styles, reduced-motion
  support, semantic landmarks and one H1 per page.
- Images are local, lazy-loaded below the fold, with width/height set. The hero image is eager and
  high-priority. Fonts are preloaded and local.
- No third-party scripts, no external requests at runtime except links you click.

## v2.0 notes

- Images: original company-profile hero and project photographs are genuine assets; all other
  photography is licensed stock (see `IMAGE-CREDITS.md`). `src/lib/images.ts` lists the width
  variants; `src/components/ResponsiveImage.astro` emits `<picture>` with WebP and JPEG sources.
- Contact page: the form has no `name` attributes and no action, so native submission cannot put
  visitor data in the URL. Direct email/phone links are always visible. With JavaScript, the
  "Prepare Email" composer builds a `mailto:` link from the current field values and invalidates
  it on every edit. Copy-to-clipboard is available as a fallback. Delivery is by the visitor's
  own email application only; there is no backend.
- Service pages use a light split editorial hero (image beside text, no dark overlays).
- Sitemap omits `lastmod` because no reliable per-page modification dates exist.
