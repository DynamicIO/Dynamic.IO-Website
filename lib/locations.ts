/**
 * Location landing pages — one per city / market we actively target for SEO.
 *
 * Why this matters: Google ranks individual *pages*, not whole sites. To rank
 * for "web development company NYC" or "web design Brooklyn", we need a
 * dedicated page that targets that exact query — not just a mention in the
 * footer. Each entry below becomes a fully indexable page at
 *   /locations/{slug}
 * with its own H1, meta, FAQs, schema, internal links, and structured data.
 */

export type LocationTier = 'primary' | 'secondary'

export interface LocationFAQ {
  question: string
  answer: string
}

export interface Location {
  /** URL slug (kebab-case, keyword-rich) */
  slug: string
  /** City + state for display ("Miami, FL") */
  displayName: string
  /** Short label for nav / cards */
  shortName: string
  /** Region (state abbreviation) */
  region: string
  regionName: string
  country: string
  /** Approx. coordinates for any geo-aware features */
  latitude: number
  longitude: number
  /**
   * primary = we have an office here and meet in person
   * secondary = we serve clients here remotely (still targeted for SEO)
   */
  tier: LocationTier
  /** Meta title (≤60 chars ideal) */
  metaTitle: string
  /** Meta description (≤160 chars ideal) */
  metaDescription: string
  /** H1 */
  heading: string
  /** Answer-first paragraph (lead, ~3 sentences) */
  answerFirst: string
  /** Short tagline / subhead */
  subhead: string
  /** Local neighborhoods / sub-markets for E-E-A-T + internal density */
  neighborhoods: string[]
  /** Local industries we work with (E-E-A-T + commercial intent) */
  industries: string[]
  /** Why work with us here */
  whyHere: string[]
  /** Stats specific to this market (testimonial-style numbers) */
  stats: { label: string; value: string }[]
  /** Location-specific FAQs (also become FAQPage JSON-LD) */
  faqs: LocationFAQ[]
  /** Hero image in /public */
  image: string
  /** Alt text for hero image */
  imageAlt: string
}

export const locations: Location[] = [
  {
    slug: 'miami',
    displayName: 'Miami, FL',
    shortName: 'Miami',
    region: 'FL',
    regionName: 'Florida',
    country: 'United States',
    latitude: 25.7617,
    longitude: -80.1918,
    tier: 'primary',
    metaTitle: 'Web Development & App Agency in Miami, FL | Dynamic.IO',
    metaDescription:
      'Dynamic.IO is a web development and mobile app agency headquartered in Miami, FL. Serving Brickell, Wynwood, Coral Gables, Doral, Miami Beach, and all of Miami-Dade.',
    heading: 'Web Development & Mobile App Agency in Miami, FL',
    subhead: 'Our home base — in-person discovery, design, and engineering.',
    answerFirst:
      'Dynamic.IO is a web development and mobile app agency headquartered in Miami, FL. We design and build custom websites, iOS and Android apps, e-commerce stores, and 3D web experiences for businesses across Miami-Dade — including Brickell, Wynwood, Coral Gables, Doral, Miami Beach, Aventura, and Coconut Grove — plus the wider South Florida market in Broward and Palm Beach counties.',
    neighborhoods: [
      'Brickell',
      'Wynwood',
      'Coral Gables',
      'Doral',
      'Miami Beach',
      'Coconut Grove',
      'Aventura',
      'Sunny Isles Beach',
      'Hialeah',
      'Kendall',
      'Homestead',
      'Downtown Miami',
      'Design District',
      'Edgewater',
    ],
    industries: [
      'Hospitality & restaurants',
      'Real estate & PropTech',
      'Fintech & banking',
      'Health & medical',
      'E-commerce & retail',
      'Logistics & shipping',
      'Yacht & marine',
      'Latin American expansion',
    ],
    whyHere: [
      'Local team — we can meet in person across Miami-Dade and Broward.',
      'Bilingual English / Spanish — built for the South Florida and LATAM market.',
      'Deep experience with hospitality, real estate, and fintech businesses.',
      'Same-day in-person discovery calls available.',
    ],
    stats: [
      { label: 'Miami clients served', value: '40+' },
      { label: 'Avg. response time', value: '< 4 hours' },
      { label: 'Years in Miami', value: '5+' },
    ],
    faqs: [
      {
        question: 'Where is Dynamic.IO located in Miami?',
        answer:
          'Dynamic.IO is headquartered in Miami, FL, serving Brickell, Wynwood, Coral Gables, Doral, Miami Beach, Aventura, and the wider Miami-Dade and Broward areas. Contact us to schedule an in-person discovery call.',
      },
      {
        question: 'Do you offer in-person meetings in Miami?',
        answer:
          'Yes. We hold in-person discovery, design review, and stakeholder workshops anywhere in Miami-Dade or Broward — including Brickell, Wynwood, Coral Gables, Doral, Aventura, Miami Beach, and Fort Lauderdale.',
      },
      {
        question: 'How much does a website cost in Miami?',
        answer:
          'Most Miami small-business marketing sites range from $5,000–$25,000. E-commerce stores start around $10,000. Custom web apps and SaaS platforms start at $25,000 and scale with feature complexity.',
      },
      {
        question: 'Do you build apps for the App Store and Google Play in Miami?',
        answer:
          'Yes. We build native iOS, native Android, and cross-platform React Native apps for Miami startups and established South Florida brands, and handle App Store + Google Play submission end-to-end.',
      },
      {
        question: 'Do you work in Spanish?',
        answer:
          'Yes — fluently. Bilingual English / Spanish communication is a core part of how we serve the Miami and Latin American market.',
      },
    ],
    image: '/Sam in USA.png',
    imageAlt:
      'Miami, FL skyline — Dynamic.IO web development and mobile app agency',
  },
  {
    slug: 'new-york-city',
    displayName: 'New York City, NY',
    shortName: 'New York City',
    region: 'NY',
    regionName: 'New York',
    country: 'United States',
    latitude: 40.7128,
    longitude: -74.006,
    tier: 'secondary',
    metaTitle: 'Web Development & App Agency in NYC | Dynamic.IO',
    metaDescription:
      'Dynamic.IO builds custom websites and mobile apps for businesses in New York City — Manhattan, Brooklyn, Queens, and the Bronx. Remote-first with on-site visits.',
    heading: 'Web Development & Mobile App Agency in NYC',
    subhead: 'Remote-first delivery for New York City startups and brands.',
    answerFirst:
      'Dynamic.IO is a web development and mobile app agency that serves New York City — Manhattan, Brooklyn, Queens, the Bronx, and Staten Island — remotely from our Miami, FL headquarters. We build custom Next.js websites, React Native iOS and Android apps, 3D web experiences, and SaaS platforms for NYC startups, established brands, and Fortune 500 teams, with on-site visits scheduled when projects need them.',
    neighborhoods: [
      'Manhattan',
      'Brooklyn',
      'Queens',
      'The Bronx',
      'Staten Island',
      'Williamsburg',
      'SoHo',
      'Tribeca',
      'Midtown Manhattan',
      'Financial District',
      'Long Island City',
      'DUMBO',
      'Greenpoint',
      'Astoria',
    ],
    industries: [
      'Fintech & finance',
      'Media & publishing',
      'Fashion & e-commerce',
      'SaaS & B2B',
      'Real estate & PropTech',
      'Hospitality & restaurants',
      'AdTech & marketing',
      'Healthcare & wellness',
    ],
    whyHere: [
      'Remote-first delivery with no time-zone friction.',
      'On-site visits in Manhattan or Brooklyn for major milestones.',
      'Senior US-based engineers — no offshore subcontracting.',
      'Experience with NYC fintech, media, and SaaS scale requirements.',
    ],
    stats: [
      { label: 'NYC projects shipped', value: '20+' },
      { label: 'Avg. response time', value: '< 4 hours' },
      { label: 'Time zone gap', value: '0 hours' },
    ],
    faqs: [
      {
        question: 'Does Dynamic.IO have an office in New York City?',
        answer:
          'No, our headquarters is in Miami, FL. We serve NYC clients remotely and schedule on-site visits to Manhattan, Brooklyn, Queens, or the Bronx for major project milestones.',
      },
      {
        question: 'Do you work with NYC startups and Fortune 500 brands?',
        answer:
          'Yes. We work with NYC seed-stage startups, growth-stage companies, and enterprise teams. Our senior engineers are comfortable both in fast-moving startup environments and inside larger product organizations.',
      },
      {
        question: 'How much does it cost to build a website in NYC?',
        answer:
          'Marketing sites in NYC typically range from $8,000–$40,000 (slightly higher than national averages due to design and content expectations). Custom web applications and SaaS platforms start at $30,000 and scale with feature complexity. We provide fixed-price proposals after a free discovery call.',
      },
      {
        question: 'How much does it cost to build a mobile app in NYC?',
        answer:
          'An MVP iOS / Android app for an NYC startup typically lands between $30,000 and $80,000. Full-featured apps with payments, social, and backend services run $80,000–$200,000+. We always quote fixed prices up front.',
      },
      {
        question: 'Can you meet in person in NYC?',
        answer:
          'Yes. For projects that warrant it, we fly to NYC for kickoff workshops, design reviews, and launch events. Travel is included in our project fees.',
      },
      {
        question: 'Are you in the same time zone as NYC?',
        answer:
          'Yes. Miami and NYC are both in the Eastern Time Zone, so working hours, standups, and Slack conversations happen with zero time-zone friction.',
      },
    ],
    image: '/Focal Stands.png',
    imageAlt:
      'New York City skyline — Dynamic.IO web development and mobile app agency serving NYC',
  },
  {
    slug: 'manhattan',
    displayName: 'Manhattan, NY',
    shortName: 'Manhattan',
    region: 'NY',
    regionName: 'New York',
    country: 'United States',
    latitude: 40.7831,
    longitude: -73.9712,
    tier: 'secondary',
    metaTitle: 'Web Design & App Development in Manhattan, NYC | Dynamic.IO',
    metaDescription:
      'Custom web development and mobile app design for Manhattan businesses — SoHo, Tribeca, Midtown, Financial District. Fixed-price quotes in 48 hours.',
    heading: 'Web Design & App Development for Manhattan Businesses',
    subhead: 'For SoHo, Tribeca, Midtown, and Financial District teams.',
    answerFirst:
      'Dynamic.IO designs and builds high-performance websites and iOS / Android apps for Manhattan businesses — from SoHo and Tribeca creative agencies to Midtown enterprise teams and Financial District fintechs. We serve Manhattan remotely from our Miami, FL headquarters with on-site visits scheduled for kickoff workshops and major milestones.',
    neighborhoods: [
      'SoHo',
      'Tribeca',
      'Midtown Manhattan',
      'Financial District',
      'Chelsea',
      'Greenwich Village',
      'Upper East Side',
      'Upper West Side',
      'Harlem',
      'Lower East Side',
    ],
    industries: [
      'Fintech & banking',
      'Media & publishing',
      'Advertising & creative',
      'Fashion & luxury',
      'Real estate & PropTech',
      'SaaS & enterprise B2B',
      'Healthcare & biotech',
    ],
    whyHere: [
      'Senior engineers comfortable with Manhattan enterprise security and compliance requirements.',
      'Design-driven approach matched to the Manhattan creative bar.',
      'Same Eastern Time Zone — zero meeting friction.',
      'Fixed-price quotes within 48 hours of discovery.',
    ],
    stats: [
      { label: 'Manhattan clients', value: '12+' },
      { label: 'Avg. Lighthouse score', value: '95+' },
      { label: 'Avg. response time', value: '< 4 hours' },
    ],
    faqs: [
      {
        question: 'Do you build websites for Manhattan businesses?',
        answer:
          'Yes. We build custom Next.js websites, e-commerce stores, and SaaS platforms for Manhattan businesses across SoHo, Tribeca, Midtown, the Financial District, and beyond. Every site ships with SEO and Core Web Vitals built in from day one.',
      },
      {
        question: 'How do you handle the security requirements of Manhattan fintech and enterprise clients?',
        answer:
          'We harden every project against the OWASP Top 10, implement SSO, MFA, role-based access, and audit logging, and prepare clients for SOC 2 and HIPAA readiness when required. Penetration testing is coordinated with third parties.',
      },
      {
        question: 'Do you meet clients in Manhattan in person?',
        answer:
          'Yes. We travel to Manhattan for kickoff workshops, design reviews, and launch events. Travel is included in our project fees.',
      },
    ],
    image: '/FIU reu website.png',
    imageAlt:
      'Manhattan skyline — Dynamic.IO web design and mobile app development for NYC',
  },
  {
    slug: 'brooklyn',
    displayName: 'Brooklyn, NY',
    shortName: 'Brooklyn',
    region: 'NY',
    regionName: 'New York',
    country: 'United States',
    latitude: 40.6782,
    longitude: -73.9442,
    tier: 'secondary',
    metaTitle: 'Web Design & App Development in Brooklyn, NY | Dynamic.IO',
    metaDescription:
      'Web development and mobile app design for Brooklyn businesses — Williamsburg, DUMBO, Greenpoint, and beyond. Modern Next.js + React Native builds.',
    heading: 'Web Design & App Development for Brooklyn Businesses',
    subhead: 'For Williamsburg, DUMBO, Greenpoint, and Brooklyn-wide brands.',
    answerFirst:
      'Dynamic.IO designs and builds modern websites and iOS / Android apps for Brooklyn businesses — independent brands in Williamsburg, creative studios in DUMBO, restaurants and retailers across Park Slope, Greenpoint, and beyond. We work remotely from our Miami, FL headquarters with on-site Brooklyn visits when needed.',
    neighborhoods: [
      'Williamsburg',
      'DUMBO',
      'Greenpoint',
      'Park Slope',
      'Bushwick',
      'Bed-Stuy',
      'Cobble Hill',
      'Boerum Hill',
      'Crown Heights',
      'Sunset Park',
    ],
    industries: [
      'Independent retail & D2C',
      'Restaurants & hospitality',
      'Creative studios & agencies',
      'Tech startups',
      'Fashion & lifestyle',
      'Music & entertainment',
    ],
    whyHere: [
      'Modern, design-first build quality that matches the Brooklyn creative bar.',
      'Comfortable working with founder-led, small-team companies.',
      'Same Eastern Time Zone — easy Slack and Zoom cadence.',
      'Transparent fixed-price proposals.',
    ],
    stats: [
      { label: 'Brooklyn clients', value: '8+' },
      { label: 'Avg. project time', value: '6 weeks' },
      { label: 'Avg. Lighthouse', value: '95+' },
    ],
    faqs: [
      {
        question: 'Do you work with small Brooklyn businesses?',
        answer:
          'Yes. A large share of our Brooklyn portfolio is small-to-mid-sized brands — independent retailers, restaurants, creative studios, and founder-led startups across Williamsburg, DUMBO, Park Slope, and Greenpoint.',
      },
      {
        question: 'How long does it take to build a Brooklyn small-business website?',
        answer:
          'A 5–10 page marketing site for a Brooklyn small business typically takes 4–6 weeks from discovery to launch. E-commerce stores take 6–10 weeks depending on integrations.',
      },
      {
        question: 'Do you travel to Brooklyn?',
        answer:
          'Yes. For projects that warrant in-person time, we fly to Brooklyn for kickoff and major milestones. Travel is included in our project fees.',
      },
    ],
    image: '/Choice Wheel.png',
    imageAlt:
      'Brooklyn, NY skyline — Dynamic.IO web design and mobile app development for Brooklyn',
  },
  {
    slug: 'fort-lauderdale',
    displayName: 'Fort Lauderdale, FL',
    shortName: 'Fort Lauderdale',
    region: 'FL',
    regionName: 'Florida',
    country: 'United States',
    latitude: 26.1224,
    longitude: -80.1373,
    tier: 'primary',
    metaTitle: 'Web Development & App Agency in Fort Lauderdale | Dynamic.IO',
    metaDescription:
      'Web design and mobile app development for Fort Lauderdale businesses — yacht, hospitality, real estate. In-person discovery from our Miami HQ.',
    heading: 'Web Development & Mobile App Agency in Fort Lauderdale',
    subhead: 'For Broward County and the Fort Lauderdale business community.',
    answerFirst:
      'Dynamic.IO is a web development and mobile app agency serving Fort Lauderdale and Broward County from our Miami, FL headquarters. We build modern websites, iOS and Android apps, and e-commerce stores for Fort Lauderdale yacht, hospitality, real estate, and professional service businesses — with in-person discovery and design reviews available across Broward.',
    neighborhoods: [
      'Downtown Fort Lauderdale',
      'Las Olas',
      'Flagler Village',
      'Wilton Manors',
      'Hollywood',
      'Pembroke Pines',
      'Coral Springs',
      'Plantation',
      'Davie',
      'Pompano Beach',
    ],
    industries: [
      'Yacht & marine',
      'Hospitality & restaurants',
      'Real estate',
      'Professional services',
      'Healthcare',
      'E-commerce',
    ],
    whyHere: [
      'In-person meetings across Fort Lauderdale and Broward County.',
      'Strong yacht, hospitality, and real-estate portfolio.',
      'Same Eastern Time Zone.',
      'Bilingual English / Spanish.',
    ],
    stats: [
      { label: 'Broward clients', value: '15+' },
      { label: 'Avg. project time', value: '6 weeks' },
      { label: 'Years in South Florida', value: '5+' },
    ],
    faqs: [
      {
        question: 'Do you serve Fort Lauderdale businesses?',
        answer:
          'Yes. Fort Lauderdale and Broward County are core service areas for Dynamic.IO. We offer in-person discovery, design review, and stakeholder workshops anywhere in Broward.',
      },
      {
        question: 'How much does a website cost in Fort Lauderdale?',
        answer:
          'Most Fort Lauderdale marketing sites cost between $5,000 and $25,000. E-commerce sites start around $10,000. Custom apps and SaaS platforms start at $25,000.',
      },
    ],
    image: '/InviteUs.png',
    imageAlt:
      'Fort Lauderdale, FL — Dynamic.IO web development and mobile app agency serving Broward County',
  },
]

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug)
}

export const primaryLocations = locations.filter((l) => l.tier === 'primary')
export const secondaryLocations = locations.filter((l) => l.tier === 'secondary')
