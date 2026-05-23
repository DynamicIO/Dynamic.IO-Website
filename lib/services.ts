/**
 * Centralized service catalog.
 *
 * Every entry here automatically becomes:
 *   - A dedicated SEO page at /services/{slug}
 *   - An entry in the XML sitemap
 *   - A card on the /services hub
 *   - A footer + navbar internal link
 *   - JSON-LD Service schema
 *
 * Slugs are deliberately keyword-rich for SEO
 * (e.g. /services/mobile-application-company).
 */

export type ServiceTier = 'primary' | 'additional'

export interface ServiceFAQ {
  question: string
  answer: string
}

export interface Service {
  slug: string
  title: string
  /** Short label used in nav/footer */
  navLabel: string
  /** H1 on the dedicated service page */
  heading: string
  /** Meta title (≤60 chars ideally) */
  metaTitle: string
  /** Meta description (≤160 chars ideally) */
  metaDescription: string
  /** Lead-in "answer-first" paragraph rendered immediately under the H1 */
  answerFirst: string
  /** Short description used on cards/lists */
  shortDescription: string
  /** Bullet list of capabilities / features */
  features: string[]
  /** Process / how-we-work steps */
  process: { step: string; description: string }[]
  /** SEO FAQs (also turned into FAQPage JSON-LD) */
  faqs: ServiceFAQ[]
  /** Hero image inside /public */
  image: string
  /** Tier: primary services get larger cards / featured placement */
  tier: ServiceTier
  /** Lucide icon name (string) — resolved in components */
  icon:
    | 'Code'
    | 'Smartphone'
    | 'Box'
    | 'MessageCircle'
    | 'Zap'
    | 'Shield'
    | 'Palette'
    | 'Database'
  /** Tailwind gradient pair used for accents */
  gradient: string
  /** Keyword-rich phrases used for internal anchor text on the home page */
  internalAnchors: string[]
}

export const services: Service[] = [
  {
    slug: 'web-development-company',
    title: 'Web Development',
    navLabel: 'Web Development',
    heading: 'Web Development Company — Custom Websites & Web Apps',
    metaTitle: 'Web Development Company Miami FL | Next.js & React | Dynamic.IO',
    metaDescription:
      'Dynamic.IO is a top web development company in Miami, FL. Custom Next.js and React websites for businesses across Miami-Dade, Brickell, Coral Gables, South Florida, NYC, and remote clients in the USA, Europe, and Middle East.',
    answerFirst:
      'Dynamic.IO is a web development company that builds custom, SEO-optimized websites and web applications using Next.js, React, and TypeScript. We work with businesses across the USA, Europe, and the Middle East — in person for clients in Miami and New York City, and fully remote everywhere else — with a focus on Core Web Vitals, accessibility, and conversion-ready design.',
    shortDescription:
      'Custom websites and web applications built with cutting-edge technologies for optimal performance, SEO, and user experience.',
    features: [
      'Next.js 14 + React 18 + TypeScript',
      'Server-side rendering for SEO',
      'Core Web Vitals & Lighthouse 95+ scores',
      'Headless CMS integration (Sanity, Contentful, Strapi)',
      'E-commerce (Shopify, Stripe, custom)',
      'API development & integrations',
      'WCAG 2.2 accessibility',
      'Continuous deployment on Vercel / AWS',
    ],
    process: [
      { step: 'Discovery', description: 'We audit your current site, competitors, and target keywords.' },
      { step: 'Design', description: 'Wireframes and high-fidelity mockups built around conversion.' },
      { step: 'Develop', description: 'Production-grade Next.js code with SSR, SEO, and analytics baked in.' },
      { step: 'Deploy', description: 'CI/CD on Vercel with preview links, monitoring, and uptime alerts.' },
      { step: 'Grow', description: 'Ongoing SEO, A/B testing, and performance tuning.' },
    ],
    faqs: [
      {
        question: 'What does a web development company do?',
        answer:
          'A web development company designs, builds, deploys, and maintains websites and web applications. At Dynamic.IO we cover strategy, UX, front-end, back-end, SEO, and ongoing performance optimization — for startups, SMBs, and enterprises across the US, Europe, and the Middle East.',
      },
      {
        question: 'Do you work with international businesses?',
        answer:
          'Yes. We meet clients in person in Miami and New York City, and serve the rest of the USA, Europe, and the Middle East fully remotely — same senior engineers, same fixed-price model.',
      },
      {
        question: 'How long does it take to build a custom website?',
        answer:
          'A marketing site typically takes 3–6 weeks. A custom web application with authentication, dashboards, and integrations usually takes 8–16 weeks depending on scope.',
      },
      {
        question: 'How much does a custom website cost?',
        answer:
          'Most small-business marketing sites range from $5,000–$25,000. Web applications start around $20,000 and scale based on features. We provide fixed-price quotes after a free discovery call.',
      },
      {
        question: 'Will my new website be SEO optimized?',
        answer:
          'Yes. Every site we build ships with server-side rendering, semantic HTML, LocalBusiness schema markup, XML sitemap, robots.txt, optimized Core Web Vitals, and meta/OG tags configured per page — exactly what we built into this site.',
      },
      {
        question: 'Do you offer website redesigns and WordPress migrations?',
        answer:
          'Yes. We migrate legacy WordPress, Wix, Squarespace, and custom PHP sites to modern Next.js stacks while preserving SEO equity through 301 redirects and content audits.',
      },
    ],
    image: '/FIU reu website.png',
    tier: 'primary',
    icon: 'Code',
    gradient: 'from-blue-500 to-cyan-500',
    internalAnchors: [
      'web development company',
      'Next.js development services',
      'custom website development',
    ],
  },
  {
    slug: 'mobile-application-company',
    title: 'App Development',
    navLabel: 'App Development',
    heading: 'Mobile App Development Company — iOS & Android',
    metaTitle: 'Mobile App Development Company Miami | iOS & Android | Dynamic.IO',
    metaDescription:
      'Miami mobile app development company building iOS, Android, and cross-platform apps with React Native. App Store submission and ASO included. Serving USA, Europe, and the Middle East.',
    answerFirst:
      'Dynamic.IO is a mobile app development company that builds native and cross-platform iOS and Android apps using React Native and Expo. We work with startups and established brands across the USA, Europe, and the Middle East — handling design, development, App Store / Google Play submission, and post-launch growth in a single engagement.',
    shortDescription:
      'Native and cross-platform mobile applications that deliver seamless experiences across all devices.',
    features: [
      'React Native + Expo cross-platform',
      'Native iOS (Swift) & Android (Kotlin) when needed',
      'Progressive Web Apps (installable, offline)',
      'Push notifications & deep linking',
      'In-app purchases & subscriptions',
      'Apple App Store + Google Play submission',
      'App Store Optimization (ASO)',
      'CI/CD with EAS Build & Fastlane',
    ],
    process: [
      { step: 'Strategy', description: 'Define platforms, monetization, and KPIs.' },
      { step: 'UX Design', description: 'Native-feeling flows for iOS and Android Human Interface Guidelines.' },
      { step: 'Build', description: 'React Native codebase with shared logic and native modules.' },
      { step: 'Submit', description: 'App Store & Google Play review handled end-to-end.' },
      { step: 'Iterate', description: 'Crash reporting, analytics, and feature releases on a weekly cadence.' },
    ],
    faqs: [
      {
        question: 'What does a mobile app development company do?',
        answer:
          'A mobile app development company designs, builds, and launches iOS and Android apps. Dynamic.IO covers UX, development, App Store / Google Play submission, and ongoing growth in a single fixed-price engagement — for clients across the USA, Europe, and the Middle East.',
      },
      {
        question: 'Do you offer in-person meetings?',
        answer:
          'Yes. We meet clients in person in Miami and New York City. Clients across the rest of the USA, Europe, and the Middle East work with us fully remotely over Zoom and Slack.',
      },
      {
        question: 'Should I choose native or cross-platform app development?',
        answer:
          'Cross-platform (React Native) is faster and cheaper for ~85% of apps. Choose native when you need heavy 3D, AR/VR, or platform-specific hardware features. We help you pick during discovery.',
      },
      {
        question: 'How long does it take to build a mobile app?',
        answer:
          'An MVP typically launches in 8–12 weeks. Full-featured apps with payments, social, and backend usually take 16–24 weeks.',
      },
      {
        question: 'Do you submit the app to the App Store and Google Play?',
        answer:
          'Yes. We manage Apple Developer and Google Play accounts, prepare screenshots and store listings, write ASO-optimized descriptions, and handle the review process.',
      },
      {
        question: 'Can you update or rebuild an existing app?',
        answer:
          'Absolutely. We audit your existing codebase, migrate to a modern stack if needed, and add new features while preserving your existing users and ratings.',
      },
    ],
    image: '/Ehgz.PNG',
    tier: 'primary',
    icon: 'Smartphone',
    gradient: 'from-green-500 to-emerald-500',
    internalAnchors: [
      'mobile application company',
      'iOS app development',
      'React Native development',
    ],
  },
  {
    slug: '3d-web-development-company',
    title: '3D Development',
    navLabel: '3D Development',
    heading: '3D Web Development & WebGL Agency',
    metaTitle: '3D Web Development Company Miami | WebGL & Three.js | Dynamic.IO',
    metaDescription:
      'Miami-based 3D web development agency. Immersive WebGL, Three.js, and AR/VR experiences for hospitality, e-commerce, and brands across the USA, Europe, and the Middle East.',
    answerFirst:
      'Dynamic.IO is a 3D web development company that builds interactive 3D experiences, product configurators, and AR/VR features using Three.js, React Three Fiber, and WebGL. We help hospitality, real-estate, and e-commerce brands across the USA, Europe, and the Middle East turn flat product pages into immersive, conversion-driving stories that work on every device.',
    shortDescription:
      'Immersive 3D experiences and interactive visualizations that bring your ideas to life in stunning detail.',
    features: [
      'Three.js & React Three Fiber',
      'GLTF / GLB optimization & draco compression',
      'Interactive product configurators',
      'WebXR for AR/VR in the browser',
      'Physics simulations (Cannon.js, Rapier)',
      'Shader programming (GLSL)',
      'Mobile-optimized 60fps rendering',
      'Spline + Blender pipeline support',
    ],
    process: [
      { step: 'Concept', description: 'Storyboard the experience and define interactions.' },
      { step: 'Modeling', description: 'Optimize assets in Blender / Spline for the web.' },
      { step: 'Engineering', description: 'Build the scene with React Three Fiber and progressive loading.' },
      { step: 'Performance', description: 'Profile and tune for 60fps on mid-tier mobile devices.' },
      { step: 'Launch', description: 'Ship with analytics on interaction events and conversion.' },
    ],
    faqs: [
      {
        question: 'What is 3D web development?',
        answer:
          '3D web development uses WebGL, Three.js, and React Three Fiber to render interactive 3D scenes directly in the browser — no plugins or app downloads required. It enables product configurators, virtual tours, games, and AR/VR experiences.',
      },
      {
        question: 'Will a 3D site work on mobile?',
        answer:
          'Yes. We optimize models, textures, and shaders to hit 60fps on mid-tier mobile devices, and we serve lighter fallbacks when needed.',
      },
      {
        question: 'How does 3D help SEO?',
        answer:
          'A 3D experience increases time-on-page and interaction signals, which Google uses as ranking factors. We render meaningful HTML around the canvas so crawlers still see your content.',
      },
      {
        question: 'Can you integrate 3D into my existing site?',
        answer:
          'Yes. We embed React Three Fiber scenes into existing Next.js, React, Shopify, and WordPress sites without rebuilding the whole project.',
      },
    ],
    image: '/Particale Visuilzier.png',
    tier: 'primary',
    icon: 'Box',
    gradient: 'from-purple-500 to-pink-500',
    internalAnchors: [
      '3D web development',
      'WebGL agency',
      'Three.js development',
    ],
  },
  {
    slug: 'technology-consulting-services',
    title: 'Consulting',
    navLabel: 'Consulting',
    heading: 'Technology Consulting Services — Fractional CTO & Audits',
    metaTitle: 'Technology Consulting Miami | Fractional CTO & Audits | Dynamic.IO',
    metaDescription:
      'Miami-based technology consulting and fractional CTO services. Architecture reviews, SEO audits, and digital transformation for businesses in the USA, Europe, and the Middle East.',
    answerFirst:
      'Dynamic.IO provides technology consulting and fractional CTO services for businesses planning a new product, scaling an existing one, or modernizing legacy systems. We serve clients across the USA, Europe, and the Middle East — delivering actionable architecture, SEO, and performance audits usually within 2 weeks — so your team can move forward with confidence.',
    shortDescription:
      'Strategic technology consulting to help businesses make informed decisions about their digital transformation.',
    features: [
      'Technology stack selection',
      'System architecture & cloud planning',
      'Code reviews & technical due diligence',
      'Performance & Core Web Vitals audits',
      'SEO audits & competitive analysis',
      'Security & compliance reviews',
      'Hiring & engineering org design',
      'AI integration strategy',
    ],
    process: [
      { step: 'Intake', description: '60-min discovery call to scope the audit.' },
      { step: 'Audit', description: '1–2 weeks of analysis with quantitative benchmarks.' },
      { step: 'Report', description: 'Written report with prioritized, costed recommendations.' },
      { step: 'Workshop', description: 'Live walkthrough with your team and stakeholders.' },
      { step: 'Implement', description: 'Optional hands-on implementation by the Dynamic.IO team.' },
    ],
    faqs: [
      {
        question: 'When should I hire a technology consultant?',
        answer:
          'Hire a consultant before major decisions: launching a new product, choosing a tech stack, raising funding, acquiring a company, or replatforming. A good audit pays for itself by preventing expensive rewrites.',
      },
      {
        question: 'What does a tech consulting engagement cost?',
        answer:
          'Audits start at $3,500 (1 week) and most full architecture reviews fall between $7,500 and $20,000. We always quote a fixed price up front.',
      },
      {
        question: 'Do you provide ongoing fractional CTO services?',
        answer:
          'Yes. We offer fractional CTO retainers for startups that need senior engineering leadership a few days per month.',
      },
    ],
    image: '/MetaData Analyzer.png',
    tier: 'primary',
    icon: 'MessageCircle',
    gradient: 'from-orange-500 to-red-500',
    internalAnchors: [
      'technology consulting services',
      'fractional CTO services',
      'architecture audit',
    ],
  },
  {
    slug: 'website-performance-optimization',
    title: 'Performance Optimization',
    navLabel: 'Performance Optimization',
    heading: 'Website Performance Optimization Services',
    metaTitle: 'Website Performance Optimization Miami | Core Web Vitals | Dynamic.IO',
    metaDescription:
      'Website performance optimization by Dynamic.IO — based in Miami, FL. Boost Core Web Vitals, LCP, INP, and Lighthouse scores for businesses in the USA, Europe, and the Middle East.',
    answerFirst:
      'Website performance optimization reduces load time and improves Core Web Vitals (LCP, INP, CLS) so your site ranks higher in Google and converts more visitors. Dynamic.IO routinely takes Lighthouse scores from the 40s into the 90s within two sprints — for startups, e-commerce stores, and enterprise platforms across the USA, Europe, and the Middle East.',
    shortDescription:
      'Lightning-fast loading times and Core Web Vitals improvements that boost SEO rankings.',
    features: [
      'Core Web Vitals (LCP, INP, CLS) tuning',
      'Image optimization (AVIF / WebP / next/image)',
      'JavaScript bundle size reduction',
      'Server-side rendering & edge caching',
      'CDN & caching strategy',
      'Database query optimization',
      'Third-party script auditing',
      'Real-user monitoring (RUM) setup',
    ],
    process: [
      { step: 'Benchmark', description: 'Lighthouse, PageSpeed Insights, and RUM baseline.' },
      { step: 'Diagnose', description: 'Identify top 10 bottlenecks ranked by impact.' },
      { step: 'Fix', description: 'Ship fixes with before/after metrics for every change.' },
      { step: 'Monitor', description: 'Set up alerts so regressions never slip back in.' },
    ],
    faqs: [
      {
        question: 'Why is website performance important for SEO?',
        answer:
          'Google uses Core Web Vitals (LCP, INP, CLS) as ranking factors. A 1-second delay can drop conversions by 7%. Fast sites rank higher and convert more.',
      },
      {
        question: 'What is a good LCP score?',
        answer:
          'A good Largest Contentful Paint (LCP) is under 2.5 seconds on mobile. Anything above 4 seconds is considered poor by Google.',
      },
      {
        question: 'How quickly can I see performance improvements?',
        answer:
          'Most clients see meaningful Lighthouse and Core Web Vitals improvements within 2–4 weeks of starting an engagement.',
      },
    ],
    image: '/Hash Generator.png',
    tier: 'additional',
    icon: 'Zap',
    gradient: 'from-yellow-500 to-orange-500',
    internalAnchors: [
      'website performance optimization',
      'Core Web Vitals consulting',
      'Lighthouse audit',
    ],
  },
  {
    slug: 'web-security-implementation',
    title: 'Security Implementation',
    navLabel: 'Security',
    heading: 'Web Security Implementation Services',
    metaTitle: 'Web Security Services Miami | OWASP, SOC 2, HIPAA | Dynamic.IO',
    metaDescription:
      'Web application security by Dynamic.IO (Miami, FL). OWASP Top 10 hardening, SOC 2, GDPR, and HIPAA readiness for fintech, health, and SaaS businesses in the USA, Europe, and Middle East.',
    answerFirst:
      'Web security implementation hardens your application against the OWASP Top 10 (XSS, CSRF, injection, broken auth, etc.), encrypts data at rest and in transit, and prepares you for SOC 2, GDPR, or HIPAA compliance. Dynamic.IO embeds security into every layer — from CSP headers to database row-level policies — for fintech, healthcare, and SaaS businesses across the USA, Europe, and the Middle East.',
    shortDescription:
      'Enterprise-grade security measures that protect your application and users.',
    features: [
      'OWASP Top 10 hardening',
      'Authentication (OAuth, SSO, MFA, passkeys)',
      'Row-level security & RBAC',
      'End-to-end encryption (TLS 1.3, AES-256)',
      'Content Security Policy (CSP) & security headers',
      'Penetration testing coordination',
      'SOC 2 / GDPR / HIPAA readiness',
      'Secrets management (Vault, Doppler, AWS KMS)',
    ],
    process: [
      { step: 'Threat Model', description: 'Map assets, attackers, and likely attack paths.' },
      { step: 'Hardening', description: 'Fix OWASP Top 10 issues and add security headers.' },
      { step: 'Compliance', description: 'Document policies for SOC 2, GDPR, or HIPAA.' },
      { step: 'Pen Test', description: 'Coordinate third-party pen test and remediation.' },
    ],
    faqs: [
      {
        question: 'What is OWASP Top 10?',
        answer:
          'OWASP Top 10 is a standard list of the most critical web application security risks (e.g. injection, broken authentication, XSS). Every site we ship is hardened against all 10.',
      },
      {
        question: 'Do you help with SOC 2 compliance?',
        answer:
          'Yes. We implement the technical controls (logging, encryption, access control, monitoring) required for SOC 2 Type II and document them for your auditor.',
      },
    ],
    image: '/Password Generator and Analyzer.png',
    tier: 'additional',
    icon: 'Shield',
    gradient: 'from-red-500 to-pink-500',
    internalAnchors: [
      'web security implementation',
      'OWASP compliance',
      'SOC 2 readiness',
    ],
  },
  {
    slug: 'ui-ux-design-services',
    title: 'UI/UX Design',
    navLabel: 'UI/UX Design',
    heading: 'UI / UX Design Services — Product Design & Figma',
    metaTitle: 'UI/UX Design Agency Miami | Product Design & Figma | Dynamic.IO',
    metaDescription:
      'UI/UX design agency based in Miami, FL. Conversion-focused product design, Figma prototypes, and design systems for startups and brands in the USA, Europe, and Middle East.',
    answerFirst:
      'UI/UX design is the practice of designing interfaces (UI) and end-to-end user flows (UX) that are both beautiful and easy to use. Dynamic.IO is a product design agency that delivers research-backed designs in Figma — wireframes, prototypes, and full design systems — that ship directly into your codebase, for startups and established brands across the USA, Europe, and the Middle East.',
    shortDescription:
      'Beautiful and intuitive interfaces grounded in user research and conversion best practices.',
    features: [
      'User research & journey mapping',
      'Wireframes & interactive prototypes (Figma)',
      'Design systems & component libraries',
      'Conversion-rate optimization (CRO)',
      'Mobile-first responsive layouts',
      'Accessibility audits (WCAG 2.2 AA)',
      'Usability testing with real users',
      'Brand identity & visual design',
    ],
    process: [
      { step: 'Research', description: 'User interviews, competitor analysis, analytics review.' },
      { step: 'Wireframe', description: 'Low-fidelity flows reviewed with stakeholders.' },
      { step: 'Design', description: 'Pixel-perfect Figma designs with a design system.' },
      { step: 'Prototype', description: 'Clickable prototypes tested with real users.' },
      { step: 'Handoff', description: 'Developer-ready specs, tokens, and components.' },
    ],
    faqs: [
      {
        question: "What's the difference between UI and UX design?",
        answer:
          'UX (User Experience) focuses on how a product flows and feels to use. UI (User Interface) focuses on the visual design — colors, type, spacing, and components. Great products need both, and we deliver them together.',
      },
      {
        question: 'Do you provide design systems?',
        answer:
          'Yes. We build production-ready design systems in Figma with matching React component libraries (often using Tailwind or shadcn/ui).',
      },
    ],
    image: '/Choice Wheel.png',
    tier: 'additional',
    icon: 'Palette',
    gradient: 'from-pink-500 to-purple-500',
    internalAnchors: [
      'UI/UX design services',
      'product design agency',
      'Figma design system',
    ],
  },
  {
    slug: 'database-architecture-services',
    title: 'Database Architecture',
    navLabel: 'Database Architecture',
    heading: 'Database Architecture & Engineering Services',
    metaTitle: 'Database Architecture Services Miami | Postgres & MongoDB | Dynamic.IO',
    metaDescription:
      'Database architecture by Dynamic.IO (Miami, FL). Postgres, MongoDB, Supabase, and DynamoDB schema design and optimization for SaaS and fintech across the USA, Europe, and Middle East.',
    answerFirst:
      'Database architecture is the design of data models, indexes, partitioning, and replication that keeps your app fast as it scales. Dynamic.IO designs and tunes Postgres, MongoDB, Supabase, and DynamoDB schemas so your queries stay under 100ms even at millions of rows — for SaaS and fintech businesses across the USA, Europe, and the Middle East.',
    shortDescription:
      'Scalable, performant data solutions designed for growth from day one.',
    features: [
      'Postgres / Supabase schema design',
      'MongoDB document modeling',
      'DynamoDB single-table design',
      'Redis caching strategies',
      'Database migrations & zero-downtime cutovers',
      'Query optimization & EXPLAIN analysis',
      'Read replicas, sharding & partitioning',
      'Backup, restore & disaster recovery',
    ],
    process: [
      { step: 'Model', description: 'Entity-relationship diagrams aligned to your business domain.' },
      { step: 'Optimize', description: 'Index strategy, query tuning, and caching layer.' },
      { step: 'Migrate', description: 'Zero-downtime migration from legacy databases.' },
      { step: 'Monitor', description: 'Slow-query alerts and capacity planning.' },
    ],
    faqs: [
      {
        question: 'How do I know if my database is slow?',
        answer:
          'If individual queries exceed 100–200ms, or your p95 page load is over 1 second from server response alone, your database is likely the bottleneck. We start with EXPLAIN ANALYZE and slow-query logs.',
      },
      {
        question: 'Should I use Postgres or MongoDB?',
        answer:
          'Postgres is the right default for ~90% of applications thanks to ACID guarantees, JSONB, and the Postgres ecosystem. Choose MongoDB when you genuinely need flexible schemas at huge scale.',
      },
    ],
    image: '/Debt Calculator.png',
    tier: 'additional',
    icon: 'Database',
    gradient: 'from-cyan-500 to-blue-500',
    internalAnchors: [
      'database architecture services',
      'Postgres consulting',
      'schema design',
    ],
  },
]

export const primaryServices = services.filter((s) => s.tier === 'primary')
export const additionalServices = services.filter((s) => s.tier === 'additional')

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

/**
 * Legacy mapping: when a user clicks an old in-page service card or footer link
 * that still references the old title (e.g. "Web Development"), this helper maps
 * it to the new dedicated route.
 */
export function getServiceUrlByTitle(title: string): string {
  const match = services.find(
    (s) =>
      s.title.toLowerCase() === title.toLowerCase() ||
      s.navLabel.toLowerCase() === title.toLowerCase(),
  )
  return match ? `/services/${match.slug}` : '/services'
}
