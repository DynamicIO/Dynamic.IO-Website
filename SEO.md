# SEO Playbook — Dynamic.IO

Everything in this site has been built around SEO best practices for 2026. This document explains what was implemented, where to configure it, and what you still need to do off-site.

---

## 0. Domain setup (do this first)

| | |
|---|---|
| **Primary domain** | `https://www.dynamicio.net` |
| **Vercel alias** | `https://dynamicio.vercel.app` |

The primary domain is already baked into `lib/seo.ts` as the default — all canonical tags, sitemap URLs, OG tags, and JSON-LD point to `www.dynamicio.net` automatically.

**Steps to wire the domain in Vercel:**
1. Go to your Vercel project → **Settings → Domains**
2. Add `www.dynamicio.net` as the **Production domain**
3. Add `dynamicio.net` (apex) and set it to redirect → `www.dynamicio.net` (301)
4. Vercel will auto-generate SSL and redirect `dynamicio.vercel.app` → `www.dynamicio.net`
5. In your domain registrar (GoDaddy, Namecheap, etc.), point:
   - `www` CNAME → `cname.vercel-dns.com`
   - apex A record → `76.76.21.21` (Vercel's IP)

Once done, every page loads at `www.dynamicio.net/…` and all SEO signals consolidate on that single canonical domain.

---

## 1. Environment variables (set these on Vercel)

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Optional | Overrides the baked-in primary domain. Defaults to `https://www.dynamicio.net` — only set this if you move to a different domain. **No trailing slash.** |
| `NEXT_PUBLIC_GA_ID` | Yes (for analytics) | Google Analytics 4 Measurement ID, e.g. `G-XXXXXXXXXX`. Without it, GA does not load. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional | Google Search Console meta tag value (only the token, not the full meta tag). The existing `/public/googlec5187ef1022096ab.html` file already verifies the domain via the file method — this var is only needed if you want a second verification method. |

After setting variables, redeploy.

---

## 2. What was implemented

### Page structure (each section now has its own indexable URL)

| URL | What it is |
|---|---|
| `/` | Home (still single-scroll experience for UX) |
| `/about` | About page (AboutPage schema, FAQs) |
| `/services` | Services hub (CollectionPage + ItemList schema) |
| `/services/web-development-company` | Keyword-rich service page |
| `/services/mobile-application-company` | Keyword-rich service page |
| `/services/3d-web-development-company` | Keyword-rich service page |
| `/services/technology-consulting-services` | Keyword-rich service page |
| `/services/website-performance-optimization` | Keyword-rich service page |
| `/services/web-security-implementation` | Keyword-rich service page |
| `/services/ui-ux-design-services` | Keyword-rich service page |
| `/services/database-architecture-services` | Keyword-rich service page |
| `/locations` | Service-area hub (all cities we work in) |
| `/locations/miami` | Miami landing page (in-person) |
| `/locations/fort-lauderdale` | Fort Lauderdale landing page (in-person) |
| `/locations/new-york-city` | New York City landing page (remote-served) |
| `/locations/manhattan` | Manhattan landing page (remote-served) |
| `/locations/brooklyn` | Brooklyn landing page (remote-served) |
| `/projects` | Portfolio index |
| `/projects/[slug]` | Dynamic project case-study pages (auto-generated for every project) |
| `/blog` | Blog index (Blog + CollectionPage schema) |
| `/blog/[slug]` | Blog posts (BlogPosting + FAQPage schema) |
| `/contact` | Contact page (ContactPage schema, FAQs) |
| `/sitemap.xml` | Auto-generated XML sitemap (every service, project, blog post) |
| `/robots.txt` | Robots policy + sitemap reference |
| `/llms.txt` | LLM-friendly index for ChatGPT, Perplexity, Claude, etc. |

### Schema markup (JSON-LD)

All schema is in `lib/schema.ts` and rendered via the `<JsonLd>` server component:

- **Organization + LocalBusiness + ProfessionalService** (multi-type) — site-wide, includes Miami address, geo coordinates, opening hours, service-area (Miami-Dade, Broward, Palm Beach + every neighborhood), price range, payment methods, languages
- **WebSite** with SearchAction — site-wide
- **WebPage / AboutPage / ContactPage / CollectionPage** — per page
- **BreadcrumbList** — every nested page
- **Service** — every service page (with multi-tier `areaServed`: cities → counties → state → country)
- **FAQPage** — every service page, about page, contact page, blog post with FAQs
- **BlogPosting** — every blog post
- **CreativeWork** — every project case study
- **ItemList** — services hub, projects hub, blog hub
- **Blog** — `/blog`

### Local SEO — Miami HQ + NYC remote market

This is the single biggest lever for a service business. Implemented:

- **Multi-type LocalBusiness schema** at the Miami HQ with geo coordinates (25.7617, -80.1918), 50-mile service radius, opening hours (M–F 9–6), price range (`$$-$$$`), payment methods, accepted languages
- **30+ service-area cities** in `lib/seo.ts` covering primary (Miami-Dade + Broward + Palm Beach) and secondary (NYC + Manhattan + Brooklyn + Queens + Bronx + Long Island + Jersey City + Hoboken) — surfaced in schema, footer pills, and meta keywords
- **Dedicated city landing pages** at `/locations/{slug}` for Miami, Fort Lauderdale, New York City, Manhattan, and Brooklyn. Each one has unique H1, meta, FAQs, neighborhood pills, industries, and Service JSON-LD with a city-specific `areaServed`. New cities can be added by appending to `lib/locations.ts`.
- **Location-led meta titles/descriptions** on every service page (e.g. "Web Development Company Miami FL | Next.js & React | Dynamic.IO")
- **Geo HTML meta tags** site-wide (`geo.region=US-FL`, `geo.placename=Miami`, `geo.position`, `ICBM`) AND **per-location geo tags** on every location landing page (so NYC pages get NY geo signals)
- **Footer "Serving Miami, NYC & beyond"** block where every city pill is a real link to its location page (huge internal-link density)
- **~350 curated keywords** (down from a 3,000+ explosion) that cover every requested term: web design, web building, web development, app building, app development, mobile app, + Miami, NYC, Manhattan, Brooklyn, Queens, Long Island, Jersey City — combined with intent modifiers (best, top) and industry verticals (fintech, real estate, hospitality)
- **Two location-targeted blog posts** capturing local search intent:
  - `/blog/how-to-choose-a-web-development-company-in-miami`
  - `/blog/how-to-choose-a-web-development-company-in-nyc`

Validate with [Google Rich Results Test](https://search.google.com/test/rich-results).

### Technical

- **Canonical URLs** — every page sets `alternates.canonical` via Next.js Metadata API
- **OG + Twitter Cards** — every page
- **Skip-to-main-content link** — accessibility win
- **`metadataBase`** — set once in `app/layout.tsx`, used by every page
- **Semantic HTML** — every page has exactly one `<h1>`, then `<h2>`/`<h3>` hierarchy
- **Image alt text** — every `next/image` has a descriptive `alt`
- **AVIF + WebP** — enabled in `next.config.js`
- **Trailing-slash policy** — `trailingSlash: false` prevents duplicate-content
- **Redirect chain prevention** — 301 redirects defined in `next.config.js` go straight to the final URL (no chain)
- **Security headers** — X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy

### Content

- **Answer-first paragraph** at the top of every service, blog, and about page
- **FAQs section** on every service page, the about page, the contact page, and most blog posts (with FAQPage JSON-LD)
- **Heading hierarchy** correct on every page
- **Variety of media** — images, code blocks, lists, breadcrumbs, FAQ accordions
- **Keyword-rich URLs** — `/services/mobile-application-company`, `/services/web-development-company`, etc.
- **Internal linking** — Hero, footer, navbar, services hub, blog hub, project pages, and home all cross-link each other

### Analytics

- `app/components/Analytics.tsx` loads GA4 via `next/script` with `strategy="afterInteractive"` so it never blocks LCP
- Anonymized IPs and automatic page views enabled

---

## 3. Adding new content

### Add a new service

Edit `lib/services.ts` and append a new entry to the `services` array. That single change automatically:

1. Adds a dedicated SEO page at `/services/{slug}`
2. Adds it to the XML sitemap
3. Adds a footer + navbar dropdown link
4. Adds a card on the services hub and the home page
5. Adds it to `llms.txt`

### Add a new city / location

Edit `lib/locations.ts` and append a new entry to the `locations` array (e.g. `boca-raton`, `queens`, `austin`). That single change automatically:

1. Adds a dedicated SEO page at `/locations/{slug}` with city-specific H1, meta, FAQs, Service JSON-LD, and per-location geo meta tags
2. Adds it to the XML sitemap
3. Adds it to the navbar + footer "Locations" column
4. Adds it to the `/locations` hub page
5. Adds it to `llms.txt`
6. If a blog post tags that city, the location page automatically surfaces it as "Read next"

### Add a new blog post

Edit `lib/blog.ts` and append a new entry to `blogPosts`. Same automatic propagation.

### Add a new project

Edit `app/data/projects.ts` and append. A new page at `/projects/{id}` is generated automatically, with sitemap + llms.txt entries.

---

## 4. Ranking strategy — how this site goes after #1

Ranking #1 for any competitive web-building / app-development query is a two-part game: **on-page targeting** (which we shipped) + **off-site authority** (which lives in the checklist below). Here is how this site is set up to win each query type:

### Local queries ("web development company Miami", "web design Brooklyn")
- Dedicated location landing page at `/locations/{slug}` with the city in the H1, the URL, the meta title, the meta description, the first paragraph, the FAQs, and the Service JSON-LD
- `LocalBusiness` JSON-LD anchored at the Miami HQ with the city listed in `areaServed`
- Per-location geo meta tags (`geo.region=US-NY`, `geo.placename=Brooklyn`, etc.)
- Internal links from the home, footer pills, service pages, navbar, and the city's matching blog post (e.g. NYC blog → NYC landing page)

### Service queries ("web design agency", "mobile app development company")
- Each service has a keyword-rich URL (`/services/web-development-company`, `/services/mobile-application-company`)
- H1 includes the exact query
- Meta title is `{Service Title} {City} | Dynamic.IO` (covers both intents)
- `Service` JSON-LD with multi-tier `areaServed` (city → county → state → country)
- 5–6 FAQs per page with `FAQPage` JSON-LD = eligible for rich results

### Service + location queries ("web development company Miami FL")
- Both signals stack on the same page. Service pages have Miami in the title/H1 and Service schema with Miami in `areaServed`; location pages cross-link to every service.

### Informational queries ("how to choose a web development company in Miami")
- Dedicated blog posts targeting exactly that phrase, with `BlogPosting` + `FAQPage` schema. Two shipped so far (Miami, NYC) — add one per priority city as you scale.

### Brand queries ("Dynamic.IO", "Dynamic IO Miami")
- `Organization` JSON-LD with `alternateName` set to "Dynamic IO", "Dynamic.IO Miami", "Dynamic.IO Web Development"
- Brand keywords in the keyword list

### What you still need to win competitive rankings
Even a perfect on-page setup will not rank #1 without **off-site authority**. Run the checklist below — the highest-impact items are Google Business Profile, real customer reviews on Google + Clutch, and 10+ quality backlinks per month.

---

## 5. Off-site SEO checklist

These are activities outside the codebase — they must be done in browser tools:

### Immediately — local SEO foundation (Miami-focused)
- [ ] **Create Google Business Profile** at https://business.google.com — category "Web designer" + "Software company" → this is THE single most important step for local pack ranking. Use the exact same address, phone, name (NAP) as in `lib/seo.ts`. Get verified by postcard.
- [ ] Add 10+ photos to Google Business Profile (office, team, projects)
- [ ] Add Apple Business Connect listing for Apple Maps + Siri results
- [ ] Submit `/sitemap.xml` to [Google Search Console](https://search.google.com/search-console)
- [ ] Submit `/sitemap.xml` to [Bing Webmaster Tools](https://www.bing.com/webmasters)
- [ ] Claim profiles on Clutch, GoodFirms, DesignRush, The Manifest, UpCity
- [ ] Add LinkedIn Company Page (and link to it from the footer — already wired)
- [ ] Create a GitHub Organization for `dynamic-io` and pin top repos
- [ ] Set up Google Analytics 4 property → put the ID in `NEXT_PUBLIC_GA_ID`

### Local citations (NAP consistency — required for local pack)
Every listing must show the exact same Name / Address / Phone (NAP) as your Google Business Profile.
- [ ] Yelp (under "Web Design" + "Software Development" categories)
- [ ] Bing Places for Business
- [ ] Apple Maps (Apple Business Connect)
- [ ] Yellow Pages
- [ ] Foursquare
- [ ] Manta
- [ ] BBB Miami chapter
- [ ] Miami-Dade Chamber of Commerce
- [ ] Greater Miami Chamber of Commerce
- [ ] Brickell Chamber of Commerce
- [ ] Florida Chamber of Commerce

### First month
- [ ] Get listed in 10+ local Miami business directories (Yelp, Yellow Pages, Foursquare, Chamber of Commerce, Manta)
- [ ] Publish 1 guest post per month on a major industry blog (Smashing Magazine, CSS-Tricks, dev.to, hashnode)
- [ ] Build 5–10 quality backlinks per month — case studies, podcast interviews, HARO
- [ ] Ask 5 happy clients for testimonials + Google reviews + Clutch reviews
- [ ] Cross-link from any other properties / portfolios you control

### Ongoing
- [ ] Publish 1–2 new blog posts per month targeting buyer-intent keywords
- [ ] Monitor Search Console for impressions, click-through rate, and indexing issues weekly
- [ ] Track Core Web Vitals in Search Console — fix any URLs that fall out of "Good"
- [ ] Run a Lighthouse + PageSpeed Insights audit before every major launch
- [ ] Set up Google Alerts for "Dynamic.IO" mentions and reply / claim links
- [ ] Track keyword rankings in Ahrefs, Semrush, or Google Search Console

---

## 6. Testing your SEO setup

After deploying:

1. **Indexing** — Visit `https://yourdomain.com/sitemap.xml` and confirm all routes appear.
2. **robots.txt** — Visit `/robots.txt` and confirm `Sitemap: https://yourdomain.com/sitemap.xml`.
3. **llms.txt** — Visit `/llms.txt` and confirm services + posts are listed.
4. **Rich results** — Paste any URL into [Google Rich Results Test](https://search.google.com/test/rich-results).
5. **OG previews** — Test in [opengraph.xyz](https://www.opengraph.xyz/) and the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
6. **Mobile-friendly** — [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly).
7. **Performance** — [PageSpeed Insights](https://pagespeed.web.dev) on the home page and 1–2 key service pages.
8. **Crawl** — Run a free [Screaming Frog](https://www.screamingfrog.co.uk/seo-spider/) crawl to verify there are zero redirect chains, zero broken links, and unique titles/descriptions on every page.

---

## 7. Files map (where the SEO logic lives)

```
lib/
  seo.ts             # Site config (URL, brand, GA ID, keywords, service areas, geo, hours)
  schema.ts          # All JSON-LD schema builders (LocalBusiness, Service, BlogPosting, ...)
  services.ts        # Service catalog → drives /services/* pages, sitemap, nav
  locations.ts       # Location catalog → drives /locations/* pages, sitemap, nav
  blog.ts            # Blog content → drives /blog/* pages, sitemap

app/
  layout.tsx         # Global metadata, LocalBusiness + WebSite JSON-LD, GA4, geo meta tags
  sitemap.ts         # /sitemap.xml (auto-generated incl. all services + locations + posts)
  robots.ts          # /robots.txt
  llms.txt/route.ts  # /llms.txt
  page.tsx           # Home — services + locations grids + recent posts
  about/page.tsx
  services/page.tsx
  services/[slug]/page.tsx
  locations/page.tsx
  locations/[slug]/page.tsx
  projects/page.tsx
  projects/[slug]/page.tsx
  contact/page.tsx
  blog/page.tsx
  blog/[slug]/page.tsx
  components/
    Analytics.tsx    # GA4 loader
    JsonLd.tsx       # Renders JSON-LD <script> tags
    Breadcrumbs.tsx  # Visible breadcrumb trail
    FAQ.tsx          # Accordion paired with FAQPage schema
    Navbar.tsx       # Multi-page nav with Services dropdown + Locations link
    Footer.tsx       # 6-column footer with services / locations / blog / NAP
```
