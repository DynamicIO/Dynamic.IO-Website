/**
 * Blog content store.
 *
 * Each post lives here as structured content (no MDX dependency required).
 * Posts automatically appear in /blog, /sitemap.xml, /llms.txt, and get
 * BlogPosting JSON-LD on their detail page.
 *
 * To add a new post, append an entry to `blogPosts` below.
 */

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string; id?: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'code'; lang?: string; code: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'cta'; text: string; href: string; label: string }

export interface BlogPost {
  slug: string
  title: string
  description: string
  metaTitle?: string
  metaDescription?: string
  date: string // ISO 8601
  updated?: string // ISO 8601
  author: string
  authorRole: string
  readingMinutes: number
  cover: string
  coverAlt: string
  tags: string[]
  /** Lead-in paragraph; rendered immediately after H1 as answer-first content */
  excerpt: string
  /** Structured body content (renders to HTML on the page) */
  body: BlogBlock[]
  /** Optional FAQs (also become FAQPage JSON-LD) */
  faqs?: { question: string; answer: string }[]
  /** Slugs of related posts to render at the bottom */
  related?: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-choose-a-web-development-company-in-nyc',
    title: 'How to Choose a Web Development Company in NYC (2026 Guide)',
    description:
      'A practical 2026 guide to picking a web development or mobile app company in New York City — what to ask, NYC-specific pricing, and how to vet remote vs. local agencies.',
    metaTitle:
      'How to Choose a Web Development Company in NYC (2026) | Dynamic.IO',
    metaDescription:
      'Choosing a web development or app development company in New York City? Learn what to ask, NYC pricing benchmarks, and how to vet local vs. remote agencies in 2026.',
    date: '2026-04-18',
    updated: '2026-05-22',
    author: 'Dynamic.IO Team',
    authorRole: 'Strategy',
    readingMinutes: 9,
    cover: '/Focal Stands.png',
    coverAlt:
      'NYC skyline with web development code overlay — how to choose a web development company in NYC',
    tags: ['New York City', 'Hiring', 'Web Development'],
    excerpt:
      'Choosing a web development or mobile app company in NYC is about three things: senior-level engineering, transparent pricing without NYC overhead markups, and the ability to operate in your time zone whether the team sits in Manhattan, Brooklyn, or further afield. Here is how we recommend vetting any NYC agency — local or remote — in 2026.',
    body: [
      { type: 'h2', text: 'Local NYC agency vs. remote agency', id: 'local-vs-remote' },
      {
        type: 'p',
        text: 'A Manhattan or Brooklyn agency gives you face-time, but you are usually paying 30–50% more for the same engineering hours just to cover NYC office overhead. A remote US-based agency in your time zone (like Dynamic.IO out of Miami) delivers the same senior talent at lower total cost and flies in for the moments that genuinely require it.',
      },
      { type: 'h2', text: 'The 7-point NYC agency checklist', id: 'checklist' },
      {
        type: 'ol',
        items: [
          'Senior US-based engineers (not offshore subcontracting)',
          'Same Eastern Time Zone — same standups, same Slack hours',
          'Portfolio with 3+ NYC-scale projects in your industry',
          'Fixed-price proposals — no hourly-rate surprises',
          'On-site visits available for kickoff and major milestones',
          'Strong security posture (SOC 2, OWASP Top 10) — table-stakes for NYC fintech / healthcare',
          'Clear post-launch support and maintenance retainer',
        ],
      },
      { type: 'h2', text: 'Typical NYC pricing in 2026', id: 'pricing' },
      {
        type: 'ul',
        items: [
          'Marketing site (5–15 pages): $8,000 – $40,000',
          'E-commerce (Shopify or custom): $15,000 – $60,000',
          'Custom web application: $30,000 – $200,000+',
          'iOS + Android mobile app: $40,000 – $250,000+',
          'Monthly maintenance retainer: $1,000 – $5,000/month',
        ],
      },
      {
        type: 'p',
        text: 'NYC marketing-site prices typically run 20–40% above the national average, almost entirely due to the cost of NYC-based agency overhead. A remote agency can deliver the same result at the national-average price.',
      },
      { type: 'h2', text: 'Questions to ask on the first call', id: 'questions' },
      {
        type: 'ul',
        items: [
          'Who specifically (by name) will write the code on my project?',
          'Can you show me NYC clients you have built for in my industry?',
          'How do you handle security, SSO, and audit logging for NYC fintech / health clients?',
          'What is your typical fixed-price range for a project like mine?',
          'How often will you travel to NYC, and is it included in your fee?',
          'How fast do you reply when something breaks during US business hours?',
        ],
      },
      { type: 'h2', text: 'Red flags', id: 'red-flags' },
      {
        type: 'ul',
        items: [
          'No portfolio of live NYC projects',
          'Refuses to give a fixed price up front',
          'Hides the actual engineers behind a sales rep',
          'Offshore team in a 10+ hour time-zone gap',
          'Cannot explain SOC 2, OWASP, or Core Web Vitals',
          'Wants a 50% deposit before you have even seen a design',
        ],
      },
      {
        type: 'cta',
        text: 'Looking for a senior US-based team for your NYC project?',
        href: '/locations/new-york-city',
        label: 'See our NYC services',
      },
    ],
    faqs: [
      {
        question: 'How much does it cost to hire a web development company in NYC?',
        answer:
          'In 2026, NYC marketing sites typically cost $8,000–$40,000. E-commerce starts around $15,000. Custom web apps start at $30,000 and scale with feature complexity. Working with a remote US-based agency in the same time zone can cut those costs 20–40% with no quality trade-off.',
      },
      {
        question: 'Should I hire a Manhattan agency or a remote one?',
        answer:
          'For most projects, a remote US-based agency in the same time zone delivers the same senior engineering at meaningfully lower cost than a Manhattan office. Choose a Manhattan agency only when you genuinely need weekly in-person time — most projects do not.',
      },
      {
        question: 'What is the best web development company in NYC?',
        answer:
          'There is no single best — it depends on your industry, budget, and timeline. Dynamic.IO is a strong fit for NYC startups, fintech, media, and SaaS companies that want senior Next.js + React Native engineering at non-Manhattan prices, in the Eastern Time Zone.',
      },
      {
        question: 'Do NYC web development companies usually work in Spanish?',
        answer:
          'Most do not. Dynamic.IO works in both English and Spanish, which is useful for NYC brands that serve Latin American markets.',
      },
    ],
    related: [
      'how-to-choose-a-web-development-company-in-miami',
      'how-much-does-a-website-cost-2026',
      'seo-checklist-for-nextjs-websites-2026',
    ],
  },
  {
    slug: 'how-to-choose-a-web-development-company-in-miami',
    title: 'How to Choose a Web Development Company in Miami (2026 Guide)',
    description:
      'A practical 2026 guide to choosing a web development or mobile app company in Miami, FL — what to ask, what to budget, and how to avoid the wrong fit.',
    metaTitle:
      'How to Choose a Web Development Company in Miami (2026) | Dynamic.IO',
    metaDescription:
      'Choosing a web development or app development company in Miami, FL? Learn what to ask, what to budget, and how to vet local agencies in this 2026 guide.',
    date: '2026-04-02',
    updated: '2026-05-22',
    author: 'Dynamic.IO Team',
    authorRole: 'Strategy',
    readingMinutes: 8,
    cover: '/Sam in USA.png',
    coverAlt:
      'Miami skyline overlay with web development code — choosing a Miami web development company',
    tags: ['Miami', 'Hiring', 'Web Development'],
    excerpt:
      'Picking the right web development or mobile app company in Miami comes down to four things: portfolio depth in your industry, transparent fixed pricing, in-house senior engineers (not subcontractors), and the ability to meet in person across Miami-Dade or Broward when it matters. Here is how we recommend vetting any South Florida agency — including us.',
    body: [
      { type: 'h2', text: 'Why local matters for a Miami business', id: 'local' },
      {
        type: 'p',
        text: 'A web development company headquartered in Miami understands the South Florida market — bilingual audiences, hospitality and real-estate-heavy demand, and the kind of seasonal traffic spikes you see around Art Basel, Miami Open, and Formula 1. A local team can also meet face-to-face in Brickell, Wynwood, Coral Gables, Doral, or Miami Beach when you need design reviews, stakeholder workshops, or in-person discovery.',
      },
      { type: 'h2', text: 'The 7-point Miami agency checklist', id: 'checklist' },
      {
        type: 'ol',
        items: [
          'Headquartered in Miami (not just a sales rep in Florida)',
          'Portfolio includes at least 3 sites in your industry',
          'Fixed-price proposals — no hourly-rate surprises',
          'In-house senior engineers; no offshore subcontracting',
          'SEO and Core Web Vitals built in from day one',
          'Bilingual (English / Spanish) communication available',
          'Clear post-launch support and maintenance retainer',
        ],
      },
      { type: 'h2', text: 'Typical Miami pricing in 2026', id: 'pricing' },
      {
        type: 'ul',
        items: [
          'Marketing site (5–15 pages): $5,000 – $25,000',
          'E-commerce (Shopify or custom): $10,000 – $50,000',
          'Custom web application: $25,000 – $150,000+',
          'iOS + Android mobile app: $30,000 – $200,000+',
          'Monthly maintenance retainer: $750 – $4,000/month',
        ],
      },
      { type: 'h2', text: 'Questions to ask on the first call', id: 'questions' },
      {
        type: 'ul',
        items: [
          'Who specifically (by name) will write the code on my project?',
          'Can I see live sites you built and that have been live for 2+ years?',
          'How do you handle SEO, Core Web Vitals, and schema markup?',
          'What is your typical fixed-price range for a project like mine?',
          'How fast do you reply when something breaks at 11pm on a Saturday?',
          'Do you sign mutual NDAs before showing client portfolios?',
        ],
      },
      { type: 'h2', text: 'Red flags', id: 'red-flags' },
      {
        type: 'ul',
        items: [
          'No portfolio of long-lived sites (only freshly launched marketing pages)',
          'Refuses to give a fixed price up front',
          'Only one or two case studies, all in unrelated industries',
          'Uses page builders (Wix, Squarespace, Webflow) for everything',
          'Cannot explain SEO, canonical tags, or Core Web Vitals',
          'No physical Miami presence — everything is remote-only',
        ],
      },
      {
        type: 'cta',
        text: 'Looking for a Miami web development company you can actually meet in person?',
        href: '/contact',
        label: 'Book a free discovery call',
      },
    ],
    faqs: [
      {
        question: 'How much does it cost to hire a web development company in Miami?',
        answer:
          'In 2026, Miami marketing sites typically cost $5,000 to $25,000. E-commerce sites start around $10,000. Custom web applications and SaaS platforms start around $25,000 and scale with feature complexity.',
      },
      {
        question: 'Should I hire a Miami agency or a remote one?',
        answer:
          'For most projects, the best fit is a Miami-headquartered agency that can meet in person for discovery and major milestones but executes remotely the rest of the time. That gives you the trust of a local team without paying for a full office overhead.',
      },
      {
        question: 'What is the best web development company in Miami?',
        answer:
          'There is no single best — it depends on your industry, budget, and timeline. Dynamic.IO specializes in fast Next.js + React Native builds with SEO and Core Web Vitals baked in. Other strong Miami options exist for WordPress, Webflow, and Shopify-specific work.',
      },
      {
        question: 'Do Miami agencies typically work in Spanish too?',
        answer:
          'Many do. Dynamic.IO works in both English and Spanish, which is a real advantage for the South Florida market and Latin American clients.',
      },
    ],
    related: [
      'how-much-does-a-website-cost-2026',
      'seo-checklist-for-nextjs-websites-2026',
    ],
  },
  {
    slug: 'seo-checklist-for-nextjs-websites-2026',
    title: 'The 2026 SEO Checklist for Next.js Websites',
    description:
      'A complete, practical SEO checklist for Next.js 14 sites — metadata, sitemap, schema, Core Web Vitals, and llms.txt.',
    metaTitle: '2026 Next.js SEO Checklist | Dynamic.IO',
    metaDescription:
      'The definitive Next.js 14 SEO checklist for 2026: metadata, App Router sitemap, JSON-LD schema, Core Web Vitals, and llms.txt.',
    date: '2026-01-15',
    updated: '2026-05-20',
    author: 'Dynamic.IO Team',
    authorRole: 'Engineering',
    readingMinutes: 9,
    cover: '/metadata-tool-v2.png',
    coverAlt: 'Dashboard showing SEO metadata analysis for a Next.js website',
    tags: ['SEO', 'Next.js', 'Web Development'],
    excerpt:
      'Next.js 14 ships with first-class SEO primitives — the Metadata API, the App Router sitemap and robots files, streaming SSR, and built-in image optimization. Here is the exact checklist we run before every launch in 2026.',
    body: [
      { type: 'h2', text: 'Why Next.js is built for SEO', id: 'why-nextjs' },
      {
        type: 'p',
        text: 'Next.js renders HTML on the server by default, which means crawlers see fully populated markup instead of an empty <div id="root">. Combined with the new Metadata API, App Router file-based sitemap, and built-in image optimization, you can ship a technically perfect SEO foundation in a single afternoon.',
      },
      { type: 'h2', text: 'The 14-point checklist', id: 'checklist' },
      {
        type: 'ol',
        items: [
          'Set metadataBase in app/layout.tsx',
          'Add a unique <title> and meta description per route',
          'Define canonical URLs with alternates.canonical',
          'Generate app/sitemap.ts with every dynamic route',
          'Generate app/robots.ts pointing to your sitemap',
          'Add Organization + WebSite JSON-LD site-wide',
          'Add Service / Article / FAQPage JSON-LD per page type',
          'Use next/image for every above-the-fold image',
          'Hit LCP < 2.5s, INP < 200ms, CLS < 0.1',
          'Add Open Graph + Twitter Card metadata',
          'Add hreflang if you serve multiple locales',
          'Add llms.txt for AI crawlers (ChatGPT, Perplexity, Claude)',
          'Submit your sitemap to Google Search Console',
          'Set up Google Analytics 4 + Search Console + Bing Webmaster',
        ],
      },
      { type: 'h2', text: '1. Set metadataBase once', id: 'metadata-base' },
      {
        type: 'p',
        text: 'Setting metadataBase in your root layout gives every page a canonical absolute URL for Open Graph and canonical tags. Without it, Next.js will warn you at build time and your social previews will break.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: "export const metadata = {\n  metadataBase: new URL('https://yourdomain.com'),\n}",
      },
      { type: 'h2', text: '2. Generate the sitemap from data, not by hand', id: 'sitemap' },
      {
        type: 'p',
        text: 'Hand-maintained sitemaps go stale fast. Loop over your central content sources (services, blog posts, projects) inside app/sitemap.ts so every new route is indexed automatically.',
      },
      { type: 'h2', text: '3. Add schema markup per page type', id: 'schema' },
      {
        type: 'p',
        text: 'Google rewards rich results. We add Organization + WebSite globally, Service on service pages, BreadcrumbList on nested pages, BlogPosting on blog posts, and FAQPage anywhere we list FAQs.',
      },
      { type: 'h2', text: '4. Do not skip llms.txt', id: 'llms-txt' },
      {
        type: 'p',
        text: "llms.txt is the new robots.txt for AI search. ChatGPT, Perplexity, and Claude crawl it to understand your site's structure and which pages are canonical. Add one at /llms.txt today.",
      },
      {
        type: 'cta',
        text: 'Want us to run this checklist on your site?',
        href: '/contact',
        label: 'Get a free SEO audit',
      },
    ],
    faqs: [
      {
        question: 'Does Next.js need an SEO plugin like Yoast?',
        answer:
          'No. Next.js 14 ships with a first-class Metadata API plus file-based sitemap.ts and robots.ts. You do not need a plugin.',
      },
      {
        question: 'How long does it take Google to index a Next.js site?',
        answer:
          'After submitting your sitemap in Google Search Console, most pages are indexed within 3–14 days. New pages are usually picked up within 24–72 hours.',
      },
      {
        question: 'Do I still need llms.txt if I have robots.txt?',
        answer:
          'Yes. robots.txt controls traditional crawlers; llms.txt is a new standard specifically for large language model crawlers and AI search engines.',
      },
    ],
    related: ['core-web-vitals-explained', 'how-much-does-a-website-cost-2026'],
  },
  {
    slug: 'core-web-vitals-explained',
    title: 'Core Web Vitals in 2026: LCP, INP, and CLS Explained',
    description:
      'Plain-English guide to Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift — and how to fix each.',
    metaTitle: 'Core Web Vitals Explained (2026) — LCP, INP, CLS | Dynamic.IO',
    metaDescription:
      'Learn what Core Web Vitals are, why they matter for SEO, and how to fix poor LCP, INP, and CLS scores in 2026.',
    date: '2026-02-12',
    author: 'Dynamic.IO Team',
    authorRole: 'Performance',
    readingMinutes: 7,
    cover: '/Particale Visuilzier.png',
    coverAlt: 'Performance dashboard showing Core Web Vitals metrics',
    tags: ['Performance', 'SEO', 'Core Web Vitals'],
    excerpt:
      'Core Web Vitals are three Google metrics that measure real-world user experience: Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). They are official ranking factors — and the easiest way to lose them is to ignore them.',
    body: [
      { type: 'h2', text: 'What are Core Web Vitals?', id: 'what' },
      {
        type: 'p',
        text: 'Core Web Vitals are three Google metrics that capture loading, interactivity, and visual stability. As of March 2024, Interaction to Next Paint (INP) replaced First Input Delay (FID), so the modern trio is LCP, INP, and CLS.',
      },
      { type: 'h2', text: 'LCP — Largest Contentful Paint', id: 'lcp' },
      {
        type: 'p',
        text: 'LCP measures how quickly the biggest above-the-fold element (usually the hero image or H1) becomes visible. Good: under 2.5 seconds. Poor: over 4 seconds.',
      },
      { type: 'h3', text: 'How to fix poor LCP', id: 'fix-lcp' },
      {
        type: 'ul',
        items: [
          'Use next/image with priority on the hero image',
          'Preconnect to your image CDN',
          'Serve AVIF or WebP instead of JPEG/PNG',
          'Stream HTML with React Server Components',
          'Cache at the edge with Vercel or Cloudflare',
        ],
      },
      { type: 'h2', text: 'INP — Interaction to Next Paint', id: 'inp' },
      {
        type: 'p',
        text: 'INP measures the latency between a user interaction (click, tap, key press) and the next paint. Good: under 200ms. Poor: over 500ms. INP is the metric most often hurt by heavy third-party scripts.',
      },
      { type: 'h3', text: 'How to fix poor INP', id: 'fix-inp' },
      {
        type: 'ul',
        items: [
          'Audit third-party scripts (analytics, chat, ads)',
          'Use next/script with strategy="lazyOnload"',
          'Break long tasks with React 18 transitions',
          'Move heavy work to web workers',
        ],
      },
      { type: 'h2', text: 'CLS — Cumulative Layout Shift', id: 'cls' },
      {
        type: 'p',
        text: 'CLS measures how much elements unexpectedly jump around the page. Good: under 0.1. Poor: over 0.25. The usual suspects are images without dimensions and dynamically injected ads or banners.',
      },
      { type: 'h3', text: 'How to fix poor CLS', id: 'fix-cls' },
      {
        type: 'ul',
        items: [
          'Always set width and height on images',
          'Reserve space for ads and embeds',
          'Avoid inserting content above existing content',
          'Use font-display: swap with a fallback metric',
        ],
      },
      {
        type: 'cta',
        text: 'Need help hitting all three thresholds?',
        href: '/services/website-performance-optimization',
        label: 'See our performance services',
      },
    ],
    faqs: [
      {
        question: 'Are Core Web Vitals a Google ranking factor?',
        answer:
          'Yes. Google confirmed Core Web Vitals as a ranking signal in the Page Experience update, and INP officially replaced FID in March 2024.',
      },
      {
        question: 'What tools measure Core Web Vitals?',
        answer:
          'Use PageSpeed Insights for lab + field data, Google Search Console for site-wide field data, and Vercel Analytics or a RUM tool for real-time monitoring.',
      },
    ],
    related: ['seo-checklist-for-nextjs-websites-2026'],
  },
  {
    slug: 'how-much-does-a-website-cost-2026',
    title: 'How Much Does a Custom Website Cost in 2026?',
    description:
      'Transparent 2026 pricing for marketing sites, e-commerce, and custom web apps — plus what drives the cost up or down.',
    metaTitle: 'How Much Does a Website Cost in 2026? | Dynamic.IO',
    metaDescription:
      'Transparent 2026 pricing for custom websites and web apps — from $5K marketing sites to $100K+ SaaS platforms, with cost drivers explained.',
    date: '2026-03-05',
    author: 'Dynamic.IO Team',
    authorRole: 'Strategy',
    readingMinutes: 6,
    cover: '/Sam in USA.png',
    coverAlt: 'Pricing chart for different website project tiers',
    tags: ['Pricing', 'Business', 'Web Development'],
    excerpt:
      'A custom website in 2026 costs anywhere from $5,000 for a 5-page marketing site to $100,000+ for a full SaaS platform. Most small-business sites land between $8,000 and $25,000, and the price is driven primarily by integrations, content volume, and design complexity.',
    body: [
      { type: 'h2', text: '2026 pricing at a glance', id: 'pricing' },
      {
        type: 'ul',
        items: [
          'Landing page: $2,000 – $5,000',
          'Marketing site (5–15 pages): $5,000 – $25,000',
          'E-commerce (Shopify / custom): $10,000 – $50,000',
          'Custom web application / SaaS: $25,000 – $150,000+',
          'Mobile + web combo: $40,000 – $200,000+',
        ],
      },
      { type: 'h2', text: 'What drives the cost?', id: 'cost-drivers' },
      {
        type: 'p',
        text: 'Two sites with the same page count can be 5x different in price. The biggest cost drivers are integrations, content volume, design complexity, performance/SEO requirements, and ongoing CMS needs.',
      },
      { type: 'h2', text: 'Why cheap sites cost more later', id: 'cheap' },
      {
        type: 'p',
        text: 'A $1,000 template site usually needs to be rebuilt within 18 months because of poor performance, weak SEO, or an unmaintainable codebase. Investing in a properly engineered foundation pays back through higher search rankings and conversion rates.',
      },
      {
        type: 'cta',
        text: 'Get a fixed-price quote in 48 hours.',
        href: '/contact',
        label: 'Request a quote',
      },
    ],
    faqs: [
      {
        question: 'Do you offer payment plans?',
        answer:
          'Yes. Most engagements are split into 3 milestones: 40% to start, 40% at design approval, 20% at launch.',
      },
      {
        question: 'Is hosting included?',
        answer:
          'We deploy to Vercel by default, which has a generous free tier. We can also deploy to AWS, Cloudflare, or your existing infrastructure.',
      },
      {
        question: 'Do you offer maintenance after launch?',
        answer:
          'Yes. We offer monthly retainers starting at $750/month for updates, monitoring, and small feature work.',
      },
    ],
    related: [
      'how-to-choose-a-web-development-company-in-miami',
      'seo-checklist-for-nextjs-websites-2026',
    ],
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getRelatedPosts(slug: string): BlogPost[] {
  const post = getPostBySlug(slug)
  if (!post?.related?.length) {
    return blogPosts.filter((p) => p.slug !== slug).slice(0, 2)
  }
  return post.related
    .map((s) => getPostBySlug(s))
    .filter((p): p is BlogPost => Boolean(p))
}

export const allBlogTags = Array.from(
  new Set(blogPosts.flatMap((p) => p.tags)),
).sort()
