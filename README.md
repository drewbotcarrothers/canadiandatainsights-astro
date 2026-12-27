# Canadian Data Insights (Astro)

Fresh Astro static-site foundation for [canadiandatainsights.com](https://canadiandatainsights.com). This is a Next.js → Astro migration — not a clone of the existing app.

## Stack

- Astro (latest stable) + TypeScript
- React islands via `@astrojs/react` (Interactive Atlas map, compare tool, blog charts via `recharts`)
- `react-simple-maps` for Canada geography + city markers
- Tailwind CSS v4 via `@tailwindcss/vite`
- Papa Parse for census CSV at build time
- Static output (`dist/`) for Hostinger FTP
- `trailingSlash: 'always'`
- `site: https://canadiandatainsights.com`

## Design tokens

| Token | Value |
| --- | --- |
| Primary navy | `#003461` |
| Tertiary maple red | `#6e000b` |
| Background | `#f9f9fd` |
| Text | `#191c1e` |
| Headings | Manrope (Google Fonts) |
| Body | Inter (Google Fonts) |

## What this slice includes

- Homepage with national KPIs, **Interactive Atlas** (React island), **provinces/territories**, and **top cities** linked to profiles
- Atlas map: `react-simple-maps` + top-15 city markers, hover panel, click-through to `/location/{slug}/`
- Canada outlines load client-side from GeoJSON (CDN); the island hydrates with `client:load`
- **~702 location profile pages** at `/location/[slug]/` generated at build from census CSV
- Profile sections: Population, Households, Incomes, Employment/Labour, Languages, Dwellings
- `/about/`, `/sources/`, `/privacy/`, `/terms/`
- **Blog** at `/blog/` + `/blog/[slug]/` (posts with hero images + recharts islands)
- **Location Comparison** at `/compare/` — React island that fetches slim census JSON
- Shared Header + Footer (Comparisons + Blog in nav)
- `public/robots.txt`, `public/llms.txt`, `public/og-default.png`, `src/pages/sitemap.xml.ts` (includes location + blog + compare URLs); JSON-LD via Layout + `src/lib/seo.ts`
- Build-time endpoint `src/pages/data/compare-locations.json.ts` → `dist/data/compare-locations.json`
- GA placeholder (`G-VQKEMEP3K9`) and GSC meta verification in layout

## Data requirement

**`Data/locations.csv` is required for `npm run build`.**

- Path: project-root `Data/locations.csv` (same layout as the Next.js site)
- ~702 rows of Statistics Canada 2021 Census geography profiles
- Committed in this repo (not gitignored)
- Slugs are generated with the same `generateSlug` rules as Next.js so URLs like `/location/toronto/` stay stable

Without the CSV, location pages and homepage province/city lists will fail at build.

## Mobile UX notes

Homepage atlas uses a capped viewport height on small screens (`~55vh`, max 520px) so the map does not dominate the page. Header mobile menu uses ≥44px tap targets. Compare selects use `text-base` (16px) to avoid iOS input zoom.

## Interactive Atlas notes

- Component: `src/components/home/CanadaMap.tsx` (React island)
- City coordinates: `src/lib/city-coordinates.ts`
- Geography URL (runtime CDN dependency):
  `https://raw.githubusercontent.com/codeforamerica/click_that_hood/master/public/data/canada.geojson`
- Marker navigation uses `window.location` to `/location/{slug}/` (trailing slash)

## What this slice excludes

- AdSense
- Shareable `/compare/{a}-vs-{b}` URLs (client-only select UI, matching current Next.js)

## Develop

```bash
npm install
npm run dev
```

## Build & deploy

```bash
npm install
npm run build
```

Deploy the contents of **`dist/`** to Hostinger via FTP (static hosting). No Node server required.

Expect `dist/location/*/index.html` for every geography in the CSV (plus static pages).

## Compare tool notes

- Page: `src/pages/compare/index.astro`
- Island: `src/components/compare/ComparisonInterface.tsx` (`client:load`)
- Slim records (~46 fields) are written at build to `/data/compare-locations.json` and fetched client-side (avoids huge HTML props)
- Select geo level + two same-level locations for side-by-side population, household, income, employment, and language stats

## Blog notes

- Content + chart data: `src/lib/blog-data.ts`
- Chart island: `src/components/blog/BlogVisualization.tsx` (`client:visible`, `recharts`)
- Hero images: `public/images/blog/`
- Slugs match the live Next.js site

## SEO & AIO (AI citation readiness)

- **JSON-LD**: sitewide `Organization` + `WebSite` in `Layout.astro` (via `src/lib/seo.ts`). Page-specific graphs for location profiles (`Place`/`City`/`AdministrativeArea` + `Dataset` + `BreadcrumbList`), blog posts (`BlogPosting` + breadcrumbs), and `/sources/` (`WebPage` + `Dataset`). No `SearchAction` (no on-site search URL).
- **`public/llms.txt`** (+ `public/.well-known/llms.txt`): orientation for AI crawlers — what CDI is, key URLs, StatsCan/OGL, citation guidance.
- **`public/robots.txt`**: Allow all + Sitemap; `Disallow: /_next/` so Google stops crawling leftover Next.js font/asset URLs; comments that AI crawlers are welcome (does not block GPTBot/Claude/etc.).
- **`public/.htaccess`**: Hostinger Apache 301s for accentless/alias location URLs (e.g. `/location/levis/` → `/location/l-vis/`, `/location/quebec-city/` → `/location/qu-bec/`, Whitby/Oakville short paths → `-town-t` slugs) and `/data` → `/sources/`. Deploy `dist/` (or `public/.htaccess` with it) so Hostinger picks this up.
- Trailing-slash redirects (`/about` → `/about/`, etc.) are expected from Astro `trailingSlash: 'always'` + Hostinger — do not disable.
- **OG/Twitter image**: `public/og-default.png` (1200×630); Layout wires `og:image` / `twitter:image` with overridable `ogImage` prop (blog posts use hero images).
- Location profiles include a clear Census 2021 attribution intro linking to `/sources/`. Titles/descriptions use real census population (and income/growth when available) for CTR.

Helpers live in `src/lib/seo.ts` and `src/components/seo/JsonLd.astro`.


## Google Analytics 4 (events)

Measurement ID: `G-VQKEMEP3K9` (loaded in `Layout.astro`).

Client helper: `src/lib/analytics.ts` (`trackEvent`). Custom events fire only when `typeof gtag === 'function'` so local builds and ad blockers do not break the site.

| Event | When | Suggested Key event? |
| --- | --- | --- |
| `location_engage` | Once after 30s on `/location/*` (`page_path`, `location_slug`) | **Yes** |
| `compare_start` | First geo-level or location selection on `/compare/` | Optional |
| `compare_complete` | Both locations selected and results shown | **Yes** |
| `atlas_city_click` | Atlas marker / “View Full Dataset” navigates to a profile | Optional |

**Action for Andrew:** In GA4 Admin → Events, mark **`location_engage`** and **`compare_complete`** as **Key events** so engagement shows up in reports (helps track mobile quality beyond bounce/session time).

## Next slices (planned)

1. AdSense (optional)
2. Shareable compare deep-links (optional)

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production static build → `dist/` |
| `npm run preview` | Preview the production build |
| `npm run ingest:inflation` | Refresh `/inflation/` from Statistics Canada. See `scripts/inflation/README.md` |
| `npm run ingest:release` | Refresh the CPI, jobs, and housing release pages, then the inflation section |
| `npm run check:inflation` | Check inflation calculator rounding against the stored indexes |
| `npm run indexnow` | Notify IndexNow (Bing and other engines) of new or updated URLs. See below |

## IndexNow

After a deploy, `scripts/indexnow.mjs` posts `{ host, key, keyLocation, urlList }` to `https://api.indexnow.org/indexnow`. Bing, Yandex, Seznam, Naver, and other IndexNow engines share that submission.

Pushes to `main` auto-deploy on Hostinger. The **IndexNow after deploy** GitHub Action then waits until the live sitemap and key file match that deploy, and submits new or updated URLs. It compares the new sitemap with the previous commit, and also includes release-day StatsCan routes (`/data/cpi/`, `/data/jobs/`, `/data/housing-starts/`, `/inflation/`) when those data files change. Dataset ingest workflows call the same Action after they push refreshed JSON, because those `GITHUB_TOKEN` commits do not start a second `push` workflow. A transient IndexNow HTTP error is retried and does not roll back the deploy.

Ownership is the key file `public/5483b424e775519ba341576afe2b02dc.txt`. The file contains only the key. `npm run build` copies it to the site root, and IndexNow fetches `https://canadiandatainsights.com/5483b424e775519ba341576afe2b02dc.txt` before accepting URLs. Submit only after that URL returns the key (HTTP 200). A 403 usually means the key file is not live yet.

```bash
# Specific pages (absolute URLs, or paths such as /inflation/)
npm run indexnow -- https://canadiandatainsights.com/inflation/ https://canadiandatainsights.com/inflation/food/

# Sitemap URLs whose <lastmod> is on or after a date
npm run indexnow -- --since 2026-11-20

# Every URL in dist/sitemap.xml, or the live sitemap if dist/ is missing
npm run indexnow

# Print the payload without sending
npm run indexnow -- --dry-run

# After a deploy: URLs whose sitemap lastmod changed, plus routes from the git diff
npm run indexnow -- --changed-from previous-sitemap.xml --git-base HEAD~1 --wait-live --soft --allow-empty
```

HTTP 200 or 202 means the batch was accepted. IndexNow allows up to 10,000 URLs per request; longer lists are sent in batches.
