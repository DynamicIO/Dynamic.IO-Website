/**
 * Location landing pages — one per city / region we actively target for SEO.
 *
 * Service model:
 *   in-person  → Miami (HQ) and New York City
 *   remote     → Rest of USA, Europe, Middle East
 *
 * Each entry becomes a fully indexable page at /locations/{slug} with its own
 * H1, meta, FAQs, schema, and internal links. Add new entries here and the
 * page, sitemap, navbar, footer, and llms.txt all update automatically.
 */

export type LocationTier = 'in-person' | 'remote'

export interface LocationFAQ {
  question: string
  answer: string
}

export interface Location {
  slug: string
  displayName: string
  shortName: string
  region: string
  regionName: string
  country: string
  latitude: number
  longitude: number
  /** in-person = we meet clients here | remote = served fully remotely */
  tier: LocationTier
  metaTitle: string
  metaDescription: string
  heading: string
  answerFirst: string
  subhead: string
  neighborhoods: string[]
  industries: string[]
  whyHere: string[]
  stats: { label: string; value: string }[]
  faqs: LocationFAQ[]
  image: string
  imageAlt: string
}

export const locations: Location[] = [
  /* ── IN-PERSON MARKETS ──────────────────────────────────────────────────── */

  {
    slug: 'miami',
    displayName: 'Miami, FL',
    shortName: 'Miami',
    region: 'FL',
    regionName: 'Florida',
    country: 'United States',
    latitude: 25.7617,
    longitude: -80.1918,
    tier: 'in-person',
    metaTitle: 'Web Development & App Agency in Miami, FL | Dynamic.IO',
    metaDescription:
      'Dynamic.IO is headquartered in Miami, FL. We meet clients in person across Brickell, Wynwood, Coral Gables, Doral, Miami Beach, and all of Miami-Dade.',
    heading: 'Web Development & Mobile App Agency in Miami, FL',
    subhead: 'Our headquarters — in-person meetings across South Florida.',
    answerFirst:
      'Dynamic.IO is a web development and mobile app agency headquartered in Miami, FL. We meet clients in person across Miami-Dade — including Brickell, Wynwood, Coral Gables, Doral, Miami Beach, Aventura, and Coconut Grove — and across the wider South Florida market in Broward and Palm Beach counties. Every project ships with SEO, Core Web Vitals, and local-market strategy built in from day one.',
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
      'Fort Lauderdale',
      'Boca Raton',
      'West Palm Beach',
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
      'Headquartered in Miami — same-day in-person discovery calls available.',
      'Bilingual English / Spanish for the South Florida and LATAM market.',
      'Deep portfolio in hospitality, real estate, and fintech.',
      'In-person design reviews, workshops, and launch events.',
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
          'Dynamic.IO is headquartered in Miami, FL. We meet clients in person anywhere across Miami-Dade and Broward — Brickell, Wynwood, Coral Gables, Doral, Miami Beach, Aventura, Fort Lauderdale, and beyond.',
      },
      {
        question: 'Do you offer in-person meetings in Miami?',
        answer:
          'Yes. Miami is our home base. We hold in-person discovery calls, design reviews, and stakeholder workshops anywhere across South Florida.',
      },
      {
        question: 'How much does a website cost in Miami?',
        answer:
          'Marketing sites typically range $5,000–$25,000. E-commerce stores start around $10,000. Custom web apps and SaaS platforms start at $25,000.',
      },
      {
        question: 'Do you work in Spanish?',
        answer:
          'Yes — fluently. Bilingual English / Spanish is a core part of how we serve the Miami and Latin American market.',
      },
      {
        question: 'Do you build apps for the App Store and Google Play?',
        answer:
          'Yes. We build native iOS, Android, and cross-platform React Native apps and handle App Store + Google Play submission end-to-end.',
      },
    ],
    image: '/Miami.jpg',
    imageAlt: 'Miami, FL — Dynamic.IO web development and mobile app agency headquarters',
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
    tier: 'in-person',
    metaTitle: 'Web Development & App Agency in NYC | In-Person | Dynamic.IO',
    metaDescription:
      'Dynamic.IO meets NYC clients in person — Manhattan, Brooklyn, Queens, and the Bronx. Custom websites, iOS & Android apps, and SEO for New York businesses.',
    heading: 'Web Development & Mobile App Agency in NYC',
    subhead: 'In-person client meetings across Manhattan, Brooklyn & Queens.',
    answerFirst:
      'Dynamic.IO serves New York City clients in person — meeting across Manhattan, Brooklyn, Queens, the Bronx, and Staten Island for discovery sessions, design workshops, and launch events. We build custom Next.js websites, React Native iOS and Android apps, 3D web experiences, and SaaS platforms for NYC startups, established brands, and enterprise teams.',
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
      'Long Island',
      'Jersey City',
      'Hoboken',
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
      'We meet NYC clients in person — discovery, workshops, and major milestones.',
      'Same Eastern Time Zone as Miami HQ — zero scheduling friction.',
      'Senior US-based engineers; no offshore subcontracting.',
      'Experience with NYC fintech, media, and SaaS scale requirements.',
    ],
    stats: [
      { label: 'NYC projects shipped', value: '20+' },
      { label: 'Avg. response time', value: '< 4 hours' },
      { label: 'Time zone', value: 'Eastern' },
    ],
    faqs: [
      {
        question: 'Do you meet NYC clients in person?',
        answer:
          'Yes. New York City is an in-person market for Dynamic.IO. We travel to Manhattan, Brooklyn, Queens, and the Bronx for discovery sessions, design reviews, and launch events.',
      },
      {
        question: 'Do you work with NYC startups and enterprise brands?',
        answer:
          'Yes. We work with NYC seed-stage startups, growth-stage companies, and enterprise teams across fintech, media, SaaS, and fashion.',
      },
      {
        question: 'How much does it cost to build a website in NYC?',
        answer:
          'Marketing sites range $8,000–$40,000. Custom web apps and SaaS platforms start at $30,000. We provide fixed-price proposals after a free discovery call.',
      },
      {
        question: 'How much does a mobile app cost in NYC?',
        answer:
          'An MVP iOS / Android app typically lands between $30,000 and $80,000. Full-featured apps run $80,000–$200,000+. We always quote fixed prices upfront.',
      },
      {
        question: 'Are you in the same time zone as NYC?',
        answer:
          'Yes. Miami and NYC are both Eastern Time — standups, Slack, and same-day calls work with zero friction.',
      },
    ],
    image: '/NYC.jpg',
    imageAlt: 'New York City — Dynamic.IO web development and mobile app agency, in-person NYC',
  },

  /* ── REMOTE MARKETS ─────────────────────────────────────────────────────── */

  {
    slug: 'usa',
    displayName: 'United States (Remote)',
    shortName: 'USA',
    region: 'US',
    regionName: 'United States',
    country: 'United States',
    latitude: 39.8283,
    longitude: -98.5795,
    tier: 'remote',
    metaTitle: 'Web Development & App Agency — USA Remote | Dynamic.IO',
    metaDescription:
      'Dynamic.IO works with US businesses nationwide, fully remote. Custom websites, iOS & Android apps, and SEO for companies across all 50 states.',
    heading: 'Web Development & App Development — Serving the US Remotely',
    subhead: 'Coast-to-coast, 100% remote for clients outside Miami and NYC.',
    answerFirst:
      'Outside of Miami and New York City, Dynamic.IO serves US clients fully remotely — from Seattle and San Francisco to Chicago, Austin, Atlanta, and everywhere in between. We operate in the Eastern Time Zone, so async Slack, Zoom standups, and same-day replies work smoothly for teams across all US time zones. Every deliverable — code, design, SEO — is the same senior-level quality we bring in person.',
    neighborhoods: [
      'Los Angeles',
      'San Francisco',
      'Chicago',
      'Houston',
      'Dallas',
      'Austin',
      'Seattle',
      'Boston',
      'Atlanta',
      'Washington DC',
      'Denver',
      'Phoenix',
      'Las Vegas',
      'San Diego',
      'Nashville',
    ],
    industries: [
      'SaaS & B2B software',
      'E-commerce & D2C',
      'Healthcare & wellness',
      'Fintech & insurance',
      'Real estate & PropTech',
      'Education & EdTech',
      'Media & entertainment',
      'Logistics & supply chain',
    ],
    whyHere: [
      'US-based senior engineers — same legal jurisdiction, same business hours.',
      'Eastern Time Zone operations overlap well with all US time zones.',
      'Fixed-price proposals; no ambiguity about scope or cost.',
      'No offshore subcontracting — your code stays in-house.',
    ],
    stats: [
      { label: 'US states served', value: '20+' },
      { label: 'Avg. response time', value: '< 4 hours' },
      { label: 'Remote since', value: '2019' },
    ],
    faqs: [
      {
        question: 'Do you serve US clients outside of Miami and NYC?',
        answer:
          'Yes — fully remotely. We work with clients across the US from coast to coast. Discovery, design reviews, and standups all happen over Zoom and Slack.',
      },
      {
        question: 'What time zone do you work in?',
        answer:
          'Eastern Time (ET). We overlap well with all US time zones — Pacific clients typically work with us mornings ET, and Central / Mountain clients have full-day availability.',
      },
      {
        question: 'Do you travel to clients outside Miami and NYC?',
        answer:
          'For larger engagements ($50,000+), we are happy to travel for a kickoff workshop or major milestone. Travel costs are agreed upfront.',
      },
      {
        question: 'Is your team based in the US?',
        answer:
          'Yes. All of our senior engineers, designers, and strategists are US-based. We do not use offshore subcontractors.',
      },
    ],
    image: '/USA.jpg',
    imageAlt: 'Dynamic.IO — web development and app development agency serving the USA remotely',
  },

  {
    slug: 'europe',
    displayName: 'Europe (Remote)',
    shortName: 'Europe',
    region: 'EU',
    regionName: 'Europe',
    country: 'International',
    latitude: 50.1109,
    longitude: 8.6821,
    tier: 'remote',
    metaTitle: 'Web Development & App Agency for European Businesses | Dynamic.IO',
    metaDescription:
      'Dynamic.IO builds websites and mobile apps for European businesses — UK, Germany, France, Netherlands, and beyond. GDPR-compliant, remote-first, English-speaking.',
    heading: 'Web Development & App Development for European Businesses',
    subhead: 'GDPR-compliant, English-speaking, remote-first for EU clients.',
    answerFirst:
      'Dynamic.IO works with European businesses fully remotely — building custom websites, iOS and Android apps, and SaaS platforms for clients across the UK, Germany, France, the Netherlands, Spain, Italy, and the wider EU. Every project is GDPR-compliant by default: privacy-first architecture, data processing agreements, and cookie consent flows are standard parts of our delivery for EU clients.',
    neighborhoods: [
      'London',
      'Berlin',
      'Amsterdam',
      'Paris',
      'Madrid',
      'Barcelona',
      'Rome',
      'Milan',
      'Stockholm',
      'Copenhagen',
      'Zurich',
      'Vienna',
      'Dublin',
      'Warsaw',
      'Lisbon',
    ],
    industries: [
      'SaaS & enterprise B2B',
      'Fintech & banking',
      'E-commerce & retail',
      'Media & publishing',
      'Healthcare & MedTech',
      'Real estate & PropTech',
      'Luxury & fashion',
      'Tourism & hospitality',
    ],
    whyHere: [
      'GDPR-compliant architecture built in from day one — not bolted on.',
      'English-language delivery; we also work with Spanish-speaking EU clients.',
      'Experienced with EU payment gateways (Stripe, Mollie, Klarna).',
      'Async-friendly workflow designed for the ET / CET time gap.',
    ],
    stats: [
      { label: 'EU projects shipped', value: '10+' },
      { label: 'GDPR compliance', value: 'Standard' },
      { label: 'Languages', value: 'EN / ES' },
    ],
    faqs: [
      {
        question: 'Do you work with businesses in Europe?',
        answer:
          'Yes — fully remotely. We work with clients across the UK, Germany, France, the Netherlands, Spain, and the wider EU. Communication is in English (and Spanish for LATAM-EU brands).',
      },
      {
        question: 'Are your projects GDPR compliant?',
        answer:
          'Yes. GDPR compliance is a standard part of our EU deliveries: privacy-first data architecture, cookie consent (GDPR-grade banners), data processing agreements, right-to-erasure flows, and minimal data collection by default.',
      },
      {
        question: 'How do you handle the time zone difference with Europe?',
        answer:
          'We work Eastern Time (UTC-5/4). For Central European clients (UTC+1/2) we overlap 9 AM–1 PM ET / 3–7 PM CET, which covers a solid 4-hour sync window. We also lean on async Slack and Loom updates so work moves even while both sides sleep.',
      },
      {
        question: 'Do you support EU payment gateways?',
        answer:
          'Yes. We integrate Stripe (EU), Mollie, Klarna, and other EU-preferred payment processors. We are also familiar with EU VAT / OSS requirements for e-commerce.',
      },
    ],
    image: '/Europe.jpg',
    imageAlt: 'Dynamic.IO — web development and mobile app agency for European businesses',
  },

  {
    slug: 'middle-east',
    displayName: 'Middle East (Remote)',
    shortName: 'Middle East',
    region: 'ME',
    regionName: 'Middle East',
    country: 'International',
    latitude: 24.7136,
    longitude: 46.6753,
    tier: 'remote',
    metaTitle: 'Web Development & App Agency for Middle East Businesses | Dynamic.IO',
    metaDescription:
      'Dynamic.IO builds websites and mobile apps for businesses in the UAE, Saudi Arabia, Qatar, Kuwait, and across the Middle East. Arabic-friendly, remote-first.',
    heading: 'Web Development & App Development for Middle East Businesses',
    subhead: 'Arabic-friendly, remote-first for UAE, KSA, Qatar & beyond.',
    answerFirst:
      'Dynamic.IO works with Middle East businesses remotely — building high-performance websites, iOS and Android apps, and e-commerce platforms for clients in the UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and beyond. We have native Arabic-language experience and deep familiarity with regional payment gateways, right-to-left (RTL) layouts, and the cultural nuances that make digital products succeed in the GCC market.',
    neighborhoods: [
      'Dubai',
      'Abu Dhabi',
      'Riyadh',
      'Jeddah',
      'Doha',
      'Kuwait City',
      'Manama',
      'Muscat',
      'Sharjah',
      'Ajman',
      'DIFC',
      'Business Bay',
      'KAEC',
      'NEOM',
    ],
    industries: [
      'Real estate & PropTech',
      'Hospitality & luxury',
      'E-commerce & retail',
      'Fintech & Islamic finance',
      'Government & smart city',
      'Oil & energy services',
      'Healthcare & wellness',
      'Education & EdTech',
    ],
    whyHere: [
      'Native Arabic language capability — RTL layouts and bilingual EN/AR builds.',
      'Familiar with GCC payment gateways: Tap, PayTabs, HyperPay, Apple Pay.',
      'Experience with Saudi Vision 2030 and UAE e-government digital projects.',
      'Async workflow designed for the large time-zone gap (ET ↔ GST/AST).',
    ],
    stats: [
      { label: 'Middle East clients', value: '8+' },
      { label: 'Languages', value: 'EN / AR / ES' },
      { label: 'GCC markets served', value: '5+' },
    ],
    faqs: [
      {
        question: 'Do you work with businesses in the UAE, Saudi Arabia, and Qatar?',
        answer:
          'Yes. We work with clients across the GCC — UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman — fully remotely. We have delivered websites and apps for hospitality, real estate, fintech, and government clients in the region.',
      },
      {
        question: 'Do you build Arabic / RTL websites and apps?',
        answer:
          'Yes. We have native Arabic language capability and experience building fully bilingual (English + Arabic) websites and React Native apps with proper RTL layout, Arabic typography, and bidirectional text handling.',
      },
      {
        question: 'How do you handle the time zone difference with the Middle East?',
        answer:
          'The Gulf Standard Time (GST) is UTC+4, which is 8 hours ahead of US Eastern Time. We schedule a shared window at 9–11 AM ET (5–7 PM GST) for live calls and rely on detailed async Loom updates and Slack threads so work progresses 24 hours a day.',
      },
      {
        question: 'Do you support GCC payment gateways?',
        answer:
          'Yes. We integrate Tap Payments, PayTabs, HyperPay, Telr, and Apple Pay for GCC clients, and can accommodate Islamic finance (no-interest) checkout flows.',
      },
      {
        question: 'Can you help with Saudi Vision 2030 or UAE digital transformation projects?',
        answer:
          'Yes. We have experience delivering web platforms and mobile apps that align with Vision 2030 sector priorities (tourism, entertainment, PropTech) and UAE Smart Government digital service standards.',
      },
    ],
    image: '/Egypt.jpg',
    imageAlt: 'Dynamic.IO — web development and app agency for UAE, Saudi Arabia, Qatar, and the Middle East',
  },
]

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug)
}

export const inPersonLocations = locations.filter((l) => l.tier === 'in-person')
export const remoteLocations = locations.filter((l) => l.tier === 'remote')

/** @deprecated use inPersonLocations / remoteLocations */
export const primaryLocations = inPersonLocations
/** @deprecated use inPersonLocations / remoteLocations */
export const secondaryLocations = remoteLocations
