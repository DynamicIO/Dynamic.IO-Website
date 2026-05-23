import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowRight, Check, MapPin } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Breadcrumbs from '../../components/Breadcrumbs'
import FAQ from '../../components/FAQ'
import { JsonLd } from '../../components/JsonLd'
import {
  locations,
  getLocationBySlug,
} from '@/lib/locations'
import { services } from '@/lib/services'
import { blogPosts } from '@/lib/blog'
import {
  webPageSchema,
  breadcrumbSchema,
  faqPageSchema,
  locationServiceSchema,
  locationPlaceSchema,
} from '@/lib/schema'
import { siteConfig } from '@/lib/seo'

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const loc = getLocationBySlug(params.slug)
  if (!loc) return {}
  const canonical = `/locations/${loc.slug}`
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: `${loc.heading} | ${siteConfig.name}`,
      description: loc.metaDescription,
      url: canonical,
      images: [{ url: loc.image, alt: loc.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: loc.metaTitle,
      description: loc.metaDescription,
      images: [loc.image],
    },
    /**
     * Per-location geo meta tags reinforce the location signal for Bing /
     * Yandex / DuckDuckGo crawlers.
     */
    other: {
      // US markets → US-FL / US-NY; international markets use their own code
      'geo.region':
        loc.country === 'United States'
          ? `US-${loc.region}`
          : loc.region,
      'geo.placename': loc.shortName,
      'geo.position': `${loc.latitude};${loc.longitude}`,
      ICBM: `${loc.latitude}, ${loc.longitude}`,
    },
  }
}

export default function LocationPage({
  params,
}: {
  params: { slug: string }
}) {
  const loc = getLocationBySlug(params.slug)
  if (!loc) notFound()

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations' },
    { name: loc.shortName, path: `/locations/${loc.slug}` },
  ]

  const otherLocations = locations.filter((l) => l.slug !== loc.slug)
  const cityBlog = blogPosts.find((p) => p.tags.includes(loc.shortName))

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: `/locations/${loc.slug}`,
            title: loc.metaTitle,
            description: loc.metaDescription,
          }),
          breadcrumbSchema(breadcrumbs),
          locationServiceSchema(loc),
          locationPlaceSchema(loc),
          faqPageSchema(loc.faqs),
        ]}
      />
      <Navbar />

      <article className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          {/* Hero */}
          <header className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium mb-4">
                <MapPin className="w-4 h-4" />
                {loc.tier === 'in-person'
                  ? `In-person market — we meet you here`
                  : `Remote-served from Miami, FL`}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-5">
                {loc.heading}
              </h1>
              {/* Answer-first */}
              <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-6">
                {loc.answerFirst}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-semibold transition-colors"
                >
                  Get a {loc.shortName} quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500 rounded-full font-semibold transition-colors"
                >
                  Browse all services
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
                {loc.stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-primary-500">{s.value}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-[4/3]">
              <Image
                src={loc.image}
                alt={loc.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </header>

          {/* Why us */}
          <section className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Why {loc.shortName} businesses choose Dynamic.IO
              </h2>
              <ul className="space-y-3">
                {loc.whyHere.map((reason) => (
                  <li key={reason} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-800 dark:text-gray-200">
                      {reason}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Industries we serve in {loc.shortName}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {loc.industries.map((ind) => (
                  <li
                    key={ind}
                    className="text-sm rounded-lg bg-gray-50 dark:bg-dark-card px-4 py-3 text-gray-800 dark:text-gray-200"
                  >
                    {ind}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Services in this city */}
          <section className="mt-20">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Services available in {loc.shortName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-dark-card p-5 hover:border-primary-500 hover:shadow-lg transition-all"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary-500">
                    {s.title} in {loc.shortName}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {s.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Neighborhoods */}
          <section className="mt-16 rounded-2xl bg-gray-50 dark:bg-dark-card p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Neighborhoods we serve in {loc.shortName}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-5">
              We work with businesses across {loc.shortName}, including:
            </p>
            <ul className="flex flex-wrap gap-2">
              {loc.neighborhoods.map((n) => (
                <li
                  key={n}
                  className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-800 dark:text-gray-200"
                >
                  {n}
                </li>
              ))}
            </ul>
          </section>

          {/* Optional: city-specific blog post */}
          {cityBlog && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Read next
              </h2>
              <Link
                href={`/blog/${cityBlog.slug}`}
                className="group block rounded-2xl border border-gray-200 dark:border-gray-800 p-6 hover:border-primary-500 hover:shadow-lg transition-all"
              >
                <div className="text-xs font-semibold text-primary-500 uppercase tracking-wide mb-1">
                  {loc.shortName} guide
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-500">
                  {cityBlog.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                  {cityBlog.description}
                </p>
              </Link>
            </section>
          )}
        </div>

        {/* FAQ */}
        <FAQ
          faqs={loc.faqs}
          heading={`${loc.shortName} — FAQs`}
          description={`Common questions from ${loc.shortName} businesses about working with Dynamic.IO.`}
        />

        {/* Other locations */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Also serving
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {otherLocations.map((l) => (
              <Link
                key={l.slug}
                href={`/locations/${l.slug}`}
                className="rounded-xl border border-gray-200 dark:border-gray-800 p-4 text-center hover:border-primary-500 hover:shadow-md transition-all"
              >
                <div className="font-semibold text-gray-900 dark:text-white text-sm">
                  {l.shortName}
                </div>
                <div className="text-xs text-gray-500">{l.region}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 text-white p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-3">
              Building in {loc.shortName}? Let&apos;s talk.
            </h2>
            <p className="text-lg opacity-90 mb-6">
              Fixed-price proposals delivered within 48 hours of a free
              discovery call.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Start your {loc.shortName} project
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </article>

      <Footer />
    </main>
  )
}
