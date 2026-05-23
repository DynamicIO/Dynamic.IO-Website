/**
 * Central SEO + brand configuration.
 *
 * Primary domain  : https://www.dynamicio.net
 * Vercel alias    : https://dynamicio.vercel.app
 *
 * All canonical tags, sitemap, robots.txt, OG tags, and JSON-LD point to the
 * PRIMARY domain. The Vercel alias should 301-redirect → primary in your
 * Vercel project settings (Domains → add www.dynamicio.net as the production
 * domain so Vercel serves it and auto-redirects the .vercel.app alias).
 *
 * Override with the NEXT_PUBLIC_SITE_URL env variable in Vercel if needed.
 */

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://www.dynamicio.net'

export const siteUrl = rawSiteUrl.replace(/\/$/, '')

export const siteConfig = {
  name: 'Dynamic.IO',
  legalName: 'Dynamic.IO LLC',
  /**
   * Primary positioning statement — used in titles, descriptions, and OG tags.
   * Location-led so it lands in local Google results.
   */
  tagline: 'Miami Web Development & Mobile App Development Agency',
  shortDescription:
    'Miami-based web development and mobile app agency. Custom websites, iOS & Android apps, 3D web experiences, and SEO for businesses across South Florida.',
  longDescription:
    'Dynamic.IO is a web development and mobile app development company in Miami, FL. We design and build high-performance websites, iOS and Android apps, 3D web experiences, and provide strategic technology consulting for businesses across Miami-Dade, Broward, and Palm Beach counties as well as nationwide clients.',
  url: siteUrl,
  ogImage: `${siteUrl}/logo.png`,
  logo: `${siteUrl}/logo.png`,

  /** Direct contact */
  email: 'DYNAMIC.IO.USA@gmail.com',
  phone: '+1-848-285-2926',
  phoneDisplay: '(848) 285-2926',

  /**
   * Full street address (street optional — set when public).
   * Used in LocalBusiness JSON-LD and Google Business Profile.
   */
  address: {
    streetAddress: '', // add when you have a public office address
    city: 'Miami',
    region: 'FL',
    regionName: 'Florida',
    postalCode: '33101',
    country: 'US',
    countryName: 'United States',
  },

  /** Approx. downtown Miami coordinates — used for LocalBusiness geo + ICBM meta */
  geo: {
    latitude: 25.7617,
    longitude: -80.1918,
    /** Service radius in meters (50 mi ≈ Miami-Dade + Broward + south Palm Beach) */
    serviceRadiusMeters: 80000,
  },

  /**
   * Cities / neighborhoods we serve. These show up as keywords, on the
   * footer "Service area" block, and in the LocalBusiness `areaServed` schema.
   *
   * Two tiers:
   *  - Primary (in-person, around the Miami HQ)
   *  - Secondary (remote, but actively targeted for SEO — NYC + boroughs)
   */
  serviceAreas: [
    // Primary — South Florida (Miami HQ + in-person radius)
    'Miami',
    'Miami Beach',
    'Brickell',
    'Wynwood',
    'Coconut Grove',
    'Coral Gables',
    'Doral',
    'Aventura',
    'Sunny Isles Beach',
    'Hialeah',
    'Kendall',
    'Homestead',
    'Fort Lauderdale',
    'Hollywood',
    'Pembroke Pines',
    'Boca Raton',
    'West Palm Beach',
    // Secondary — New York metro (remote-served, SEO-targeted)
    'New York City',
    'Manhattan',
    'Brooklyn',
    'Queens',
    'The Bronx',
    'Staten Island',
    'Long Island',
    'Jersey City',
    'Newark',
    'Hoboken',
    'Williamsburg',
    'SoHo',
    'Tribeca',
    'Midtown Manhattan',
    'Financial District',
  ],

  /**
   * Primary HQ city vs. secondary remote-served markets. Used to label things
   * differently on each location page ("Visit our Miami office" vs.
   * "Serving NYC remotely").
   */
  primaryMarket: 'Miami',
  secondaryMarkets: ['New York City'],

  /** Business hours — used in LocalBusiness schema */
  openingHours: [
    { days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '09:00', closes: '18:00' },
  ],

  /** Price range — Google requires $-$$$$ for LocalBusiness */
  priceRange: '$$-$$$',

  founder: 'Dynamic.IO Team',
  foundingDate: '2019-01-01',

  sameAs: [
    'https://www.linkedin.com/company/dynamic-io',
    'https://github.com/dynamic-io',
    'https://twitter.com/dynamic_io',
  ],

  /**
   * Keyword strategy — composed below from logical service / location buckets
   * so it stays maintainable and de-duplicated. 100+ targeted phrases.
   */
  keywords: buildKeywords(),

  /**
   * Google Analytics 4 Measurement ID (G-XXXXXXXXXX).
   * Set NEXT_PUBLIC_GA_ID in your env to enable analytics.
   */
  gaId: process.env.NEXT_PUBLIC_GA_ID || '',
  /**
   * Google Search Console verification token (the value, not the file).
   * The existing /public/googlec5187ef1022096ab.html file remains valid.
   */
  googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
}

export type SiteConfig = typeof siteConfig

export function absoluteUrl(path: string = '/') {
  const p = path.startsWith('/') ? path : `/${path}`
  return `${siteUrl}${p === '/' ? '' : p}`
}

/**
 * Format a "Miami, FL" style location string for inline use in copy / titles.
 */
export const locationLabel = 'Miami, FL'

/**
 * Curated keyword list — every important commercial-intent variation in a
 * compact ~150-entry set. We do not blow up to thousands of cross-product
 * combinations because:
 *
 *   1. Google ignores the meta `keywords` tag entirely
 *   2. Bing barely uses it, and only the first ~50 terms
 *   3. A huge meta keywords tag looks spammy to humans reviewing the source
 *
 * The REAL ranking work happens in: page titles, H1s, body copy, internal
 * link anchors, URLs, and JSON-LD schema — all of which exhaustively cover
 * web design / web building / web development / app building / app development
 * combined with Miami, NYC, Manhattan, Brooklyn, etc.
 */
function buildKeywords(): string[] {
  const k = new Set<string>()

  // ── 1. Generic service terms (every common phrasing) ────────────────────
  const generic = [
    // Web
    'web design',
    'web design services',
    'website design',
    'web building',
    'website building',
    'web builder',
    'website builder',
    'web development',
    'website development',
    'web developer',
    'website developer',
    'web app development',
    'custom website design',
    'custom web development',
    'professional web design',
    'responsive web design',
    'web design company',
    'web design agency',
    'web development company',
    'web development agency',
    // App
    'app design',
    'app building',
    'app development',
    'app developer',
    'app development company',
    'app development agency',
    'mobile app design',
    'mobile app building',
    'mobile app development',
    'mobile app developer',
    'mobile application development',
    'mobile application company',
    'iOS app development',
    'iOS app developer',
    'Android app development',
    'Android app developer',
    'iPhone app developer',
    'React Native developer',
    'cross-platform app development',
    // Adjacent
    'ecommerce web development',
    'ecommerce website design',
    'Shopify developer',
    'WordPress developer',
    'SaaS web development',
    '3D web development',
    'WebGL development',
    'Three.js developer',
    'UI UX design agency',
    'product design agency',
    'SEO company',
    'SEO agency',
    'local SEO services',
    'technology consulting',
    'fractional CTO',
    'custom software development',
    'website redesign',
    'website performance optimization',
    'Core Web Vitals optimization',
    'website security services',
  ]
  for (const x of generic) k.add(x)

  // ── 2. Highest-intent service × city combos ─────────────────────────────
  // For each "core" service phrase we add Miami AND NYC variations. This is
  // the bucket that actually moves search rankings via title/H1 reinforcement.
  const coreServices = [
    'web design company',
    'web design agency',
    'web development company',
    'web development agency',
    'website design',
    'website building',
    'website builder',
    'app development company',
    'app development agency',
    'mobile app development company',
    'iOS app developer',
    'Android app developer',
    'React Native developer',
    'ecommerce web development',
    'Shopify developer',
    '3D web development',
    'SEO company',
  ]
  const primaryCities = [
    'Miami',
    'Miami FL',
    'Miami Beach',
    'Brickell',
    'Coral Gables',
    'Fort Lauderdale',
    'South Florida',
  ]
  const secondaryCities = [
    'NYC',
    'New York',
    'New York City',
    'Manhattan',
    'Brooklyn',
    'Queens',
    'Long Island',
    'Jersey City',
  ]
  for (const s of coreServices) {
    for (const c of [...primaryCities, ...secondaryCities]) {
      k.add(`${s} ${c}`)
    }
  }

  // ── 3. "best / top" intent modifiers for top-converting queries ─────────
  for (const c of ['Miami', 'NYC', 'New York City', 'Brooklyn', 'Manhattan']) {
    k.add(`best web design company ${c}`)
    k.add(`top web development company ${c}`)
    k.add(`best app development company ${c}`)
    k.add(`best mobile app developers ${c}`)
  }

  // ── 4. "Near me" + informational ─────────────────────────────────────────
  k.add('web design near me')
  k.add('web developer near me')
  k.add('app developer near me')
  k.add('how much does a website cost')
  k.add('how much does an app cost')

  // ── 5. Industry verticals (high commercial intent) ──────────────────────
  for (const v of [
    'real estate website design',
    'restaurant website design',
    'law firm website design',
    'fintech app development',
    'healthcare app development',
    'hospitality website design',
    'startup web development',
  ]) {
    k.add(v)
  }

  // ── 6. Brand ─────────────────────────────────────────────────────────────
  k.add('Dynamic.IO')
  k.add('Dynamic IO')
  k.add('Dynamic.IO Miami')
  k.add('Dynamic.IO NYC')

  return Array.from(k)
}
