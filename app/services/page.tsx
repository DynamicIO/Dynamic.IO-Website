import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Breadcrumbs from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import {
  services,
  primaryServices,
  additionalServices,
} from '@/lib/services'
import {
  webPageSchema,
  breadcrumbSchema,
  itemListSchema,
} from '@/lib/schema'
import { siteConfig } from '@/lib/seo'

const title = 'Web Development & Mobile App Services | Dynamic.IO'
const description =
  'Dynamic.IO services: web development, mobile app development, 3D web, technology consulting, performance optimization, security, UI/UX design, and database architecture — for businesses in the USA, Europe, and the Middle East.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/services' },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: '/services',
  },
}

export default function ServicesPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: '/services',
            title,
            description,
            type: 'CollectionPage',
          }),
          breadcrumbSchema(breadcrumbs),
          itemListSchema(
            'Dynamic.IO services',
            services.map((s) => ({
              name: s.heading,
              path: `/services/${s.slug}`,
            })),
          ),
        ]}
      />
      <Navbar />

      <article className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <header className="mt-6 mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Web Development & Mobile App{' '}
              <span className="text-primary-500">Services</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl leading-relaxed">
              Dynamic.IO offers eight focused services across web, mobile, 3D,
              and strategy — for businesses across the USA, Europe, and the
              Middle East. We meet clients in person in Miami and New York City,
              and work fully remote everywhere else. Each service has a dedicated
              page with capabilities, process, pricing guidance, and FAQs.
            </p>
          </header>

          {/* Primary services */}
          <section aria-labelledby="primary-heading" className="mb-16">
            <h2
              id="primary-heading"
              className="text-2xl font-bold text-gray-900 dark:text-white mb-6"
            >
              Core services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {primaryServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-dark-card p-8 hover:border-primary-500 hover:shadow-2xl transition-all"
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} mb-4`}
                  >
                    <span className="sr-only">{service.title} icon</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500">
                    {service.heading}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {service.shortDescription}
                  </p>
                  <ul className="space-y-1 mb-5">
                    {service.features.slice(0, 4).map((f) => (
                      <li
                        key={f}
                        className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-1 text-primary-500 font-semibold group-hover:gap-2 transition-all">
                    See full details <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Additional */}
          <section aria-labelledby="additional-heading" className="mb-16">
            <h2
              id="additional-heading"
              className="text-2xl font-bold text-gray-900 dark:text-white mb-6"
            >
              Additional expertise
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {additionalServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-dark-card p-5 hover:border-primary-500 hover:shadow-lg transition-all"
                >
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary-500">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {service.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 text-white p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-3">Not sure which service fits?</h2>
            <p className="text-lg opacity-90 mb-6">
              Book a free 30-minute discovery call and we will recommend the
              right scope, timeline, and budget for your goals.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Book a free call
              <ArrowRight className="w-5 h-5" />
            </Link>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  )
}
