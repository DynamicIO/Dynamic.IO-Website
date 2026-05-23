/**
 * JSON-LD schema builders. Keep all schema in one place so it stays consistent
 * across pages and easy to audit with the Google Rich Results test.
 */

import { absoluteUrl, siteConfig, siteUrl } from './seo'
import type { Service } from './services'
import type { BlogPost } from './blog'
import type { Location } from './locations'

/**
 * Multi-typed schema node. We declare the entity as Organization + LocalBusiness
 * + ProfessionalService so it is eligible for both knowledge panel results AND
 * the Google local pack (map results) for "web development company Miami" etc.
 *
 * `@id` stays stable so every other schema (WebSite, WebPage, BlogPosting...)
 * can reference this same entity via `{ "@id": ... }`.
 */
export function organizationSchema() {
  const addr = siteConfig.address
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
    '@id': `${siteUrl}#organization`,
    name: siteConfig.name,
    alternateName: [
      'Dynamic IO',
      'Dynamic.IO Miami',
      'Dynamic.IO Web Development',
    ],
    legalName: siteConfig.legalName,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: siteConfig.logo,
      width: 512,
      height: 512,
    },
    image: siteConfig.ogImage,
    description: siteConfig.longDescription,
    slogan: 'Code. Design. Dominate.',
    foundingDate: siteConfig.foundingDate,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    priceRange: siteConfig.priceRange,
    currenciesAccepted: 'USD',
    paymentAccepted: 'Credit Card, Bank Transfer, ACH, Wire',
    address: {
      '@type': 'PostalAddress',
      ...(addr.streetAddress ? { streetAddress: addr.streetAddress } : {}),
      addressLocality: addr.city,
      addressRegion: addr.region,
      postalCode: addr.postalCode,
      addressCountry: addr.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: `https://www.google.com/maps/place/Miami,+FL/@${siteConfig.geo.latitude},${siteConfig.geo.longitude},12z`,
    /**
     * Service area: a 50-mile circle around Miami covers Miami-Dade, Broward,
     * and south Palm Beach — plus we explicitly list every neighborhood / city
     * for keyword + entity matching.
     */
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude,
        },
        geoRadius: siteConfig.geo.serviceRadiusMeters,
      },
      ...siteConfig.serviceAreas.map((name) => ({
        '@type': 'City',
        name,
      })),
      {
        '@type': 'AdministrativeArea',
        name: 'Miami-Dade County',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Broward County',
      },
      {
        '@type': 'State',
        name: 'Florida',
      },
      {
        '@type': 'Country',
        name: 'United States',
      },
    ],
    openingHoursSpecification: siteConfig.openingHours.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.days.map(
        (d) =>
          ({
            Mo: 'Monday',
            Tu: 'Tuesday',
            We: 'Wednesday',
            Th: 'Thursday',
            Fr: 'Friday',
            Sa: 'Saturday',
            Su: 'Sunday',
          }[d]),
      ),
      opens: slot.opens,
      closes: slot.closes,
    })),
    knowsAbout: [
      'Web development',
      'Mobile app development',
      'iOS app development',
      'Android app development',
      'React Native development',
      'Next.js development',
      'React development',
      '3D web development',
      'WebGL',
      'Three.js',
      'SEO',
      'Core Web Vitals',
      'Technology consulting',
      'UI/UX design',
      'Database architecture',
      'E-commerce development',
    ],
    /**
     * Aggregated service catalog — appears as related items in the Google
     * knowledge panel.
     */
    makesOffer: [
      'Web Development',
      'Mobile App Development',
      '3D Web Development',
      'Technology Consulting',
      'Website Performance Optimization',
      'Web Security Implementation',
      'UI/UX Design',
      'Database Architecture',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name,
        areaServed: `${addr.city}, ${addr.region}`,
      },
    })),
    sameAs: siteConfig.sameAs,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: siteConfig.email,
        telephone: siteConfig.phone,
        areaServed: ['US', 'CA', 'MX', 'GB', 'AE', 'SA'],
        availableLanguage: ['English', 'Spanish', 'Arabic'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: siteConfig.email,
        telephone: siteConfig.phone,
        areaServed: 'US',
        availableLanguage: ['English', 'Spanish'],
      },
    ],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}#website`,
    url: siteUrl,
    name: siteConfig.name,
    description: siteConfig.shortDescription,
    publisher: { '@id': `${siteUrl}#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/blog?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function webPageSchema({
  path,
  title,
  description,
  type = 'WebPage',
}: {
  path: string
  title: string
  description: string
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'
}) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: { '@id': `${siteUrl}#website` },
    about: { '@id': `${siteUrl}#organization` },
    inLanguage: 'en-US',
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function serviceSchema(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(`/services/${service.slug}`)}#service`,
    name: service.heading,
    description: service.metaDescription,
    serviceType: service.title,
    category: service.title,
    provider: { '@id': `${siteUrl}#organization` },
    /**
     * Multi-tiered area served — local first (drives the local pack), then
     * regional / national so the page can still rank for non-local queries.
     */
    areaServed: [
      ...siteConfig.serviceAreas.map((name) => ({
        '@type': 'City',
        name,
      })),
      { '@type': 'AdministrativeArea', name: 'Miami-Dade County' },
      { '@type': 'AdministrativeArea', name: 'Broward County' },
      { '@type': 'State', name: 'Florida' },
      { '@type': 'Country', name: 'United States' },
    ],
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: absoluteUrl(`/services/${service.slug}`),
      servicePhone: siteConfig.phone,
      availableLanguage: ['English', 'Spanish'],
    },
    url: absoluteUrl(`/services/${service.slug}`),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} capabilities`,
      itemListElement: service.features.map((feature) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: feature,
        },
      })),
    },
  }
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }
}

export function blogPostingSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${absoluteUrl(`/blog/${post.slug}`)}#article`,
    headline: post.title,
    description: post.description,
    image: [absoluteUrl(post.cover)],
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: {
      '@type': 'Organization',
      name: post.author,
      url: siteUrl,
    },
    publisher: { '@id': `${siteUrl}#organization` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(`/blog/${post.slug}`),
    },
    keywords: post.tags.join(', '),
    articleSection: post.tags[0] ?? 'Web Development',
    wordCount: estimateWordCount(post),
    inLanguage: 'en-US',
  }
}

export function itemListSchema(
  name: string,
  items: { name: string; path: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  }
}

export function creativeWorkSchema({
  name,
  description,
  image,
  url,
  detailUrl,
}: {
  name: string
  description: string
  image: string
  url: string
  detailUrl: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name,
    description,
    image: absoluteUrl(image),
    url: detailUrl,
    creator: { '@id': `${siteUrl}#organization` },
    mainEntityOfPage: absoluteUrl(url),
  }
}

/**
 * Per-location landing page schema. We deliberately do NOT claim a
 * `PostalAddress` for cities where we don't actually have a physical office —
 * fake addresses get penalized. Instead we use a `Service` schema with an
 * explicit `areaServed` City and `provider` pointing to the real Miami HQ.
 *
 * For our primary HQ city we DO emit a `LocalBusiness` reference because the
 * address is real.
 */
export function locationServiceSchema(location: Location) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(`/locations/${location.slug}`)}#service`,
    name: `Web Development & Mobile App Services in ${location.displayName}`,
    description: location.metaDescription,
    serviceType: 'Web and mobile application development',
    provider: { '@id': `${siteUrl}#organization` },
    areaServed: [
      {
        '@type': 'City',
        name: location.shortName,
        containedInPlace: {
          '@type': 'State',
          name: location.regionName,
        },
      },
      ...location.neighborhoods.map((n) => ({
        '@type': 'Place',
        name: n,
      })),
    ],
    url: absoluteUrl(`/locations/${location.slug}`),
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: absoluteUrl(`/locations/${location.slug}`),
      servicePhone: siteConfig.phone,
      availableLanguage: ['English', 'Spanish'],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Services available in ${location.displayName}`,
      itemListElement: [
        'Web design',
        'Web development',
        'Mobile app development',
        '3D web development',
        'E-commerce development',
        'SEO',
        'Technology consulting',
      ].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  }
}

/**
 * For our actual HQ city we additionally surface a LocalBusiness-style
 * reference (linked to the canonical organization node) so Google clearly
 * understands the page is about the real physical location.
 */
export function locationPlaceSchema(location: Location) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Place',
    '@id': `${absoluteUrl(`/locations/${location.slug}`)}#place`,
    name: `${siteConfig.name} — ${location.displayName}`,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: location.latitude,
      longitude: location.longitude,
    },
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: location.regionName,
    },
  }
}

function estimateWordCount(post: BlogPost): number {
  let words = (post.excerpt ?? '').split(/\s+/).length
  for (const block of post.body) {
    if ('text' in block && block.text) words += block.text.split(/\s+/).length
    if ('items' in block) {
      for (const item of block.items) words += item.split(/\s+/).length
    }
    if (block.type === 'code') words += block.code.split(/\s+/).length
  }
  return words
}
