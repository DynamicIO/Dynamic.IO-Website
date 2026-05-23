import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, MapPin, Building2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Breadcrumbs from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import {
  locations,
  inPersonLocations,
  remoteLocations,
} from '@/lib/locations'
import {
  webPageSchema,
  breadcrumbSchema,
  itemListSchema,
} from '@/lib/schema'

  const title = 'Service Areas — Web & App Development | Miami, NYC, USA, Europe, Middle East'
const description =
  'Dynamic.IO meets clients in person in Miami and NYC, and serves the rest of USA, Europe, and the Middle East fully remotely. Same senior-level quality everywhere.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/locations' },
  openGraph: { title, description, url: '/locations' },
}

export default function LocationsHubPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations' },
  ]

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: '/locations',
            title,
            description,
            type: 'CollectionPage',
          }),
          breadcrumbSchema(breadcrumbs),
          itemListSchema(
            'Dynamic.IO service locations',
            locations.map((l) => ({
              name: `${l.shortName} (${l.region})`,
              path: `/locations/${l.slug}`,
            })),
          ),
        ]}
      />
      <Navbar />

      <article className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <header className="mt-8 mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Web & App Development{' '}
              <span className="text-primary-500">Service Areas</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-200 max-w-3xl leading-relaxed">
              Dynamic.IO meets clients <strong>in person</strong> in Miami (our
              HQ) and New York City. We serve the rest of the USA, Europe, and
              the Middle East <strong>fully remotely</strong> — same senior
              engineers, same fixed-price model, same 48-hour delivery on
              proposals.
            </p>
          </header>

          {/* In-person */}
          <section aria-labelledby="inperson-loc" className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <Building2 className="w-5 h-5 text-primary-500" />
              <h2
                id="inperson-loc"
                className="text-2xl font-bold text-gray-900 dark:text-white"
              >
                In-person markets
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inPersonLocations.map((loc) => (
                <LocationCard key={loc.slug} loc={loc} />
              ))}
            </div>
          </section>

          {/* Remote */}
          <section aria-labelledby="remote-loc" className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="w-5 h-5 text-primary-500" />
              <h2
                id="remote-loc"
                className="text-2xl font-bold text-gray-900 dark:text-white"
              >
                Remote-served markets
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {remoteLocations.map((loc) => (
                <LocationCard key={loc.slug} loc={loc} />
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 text-white p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-3">
              Wherever you are, let&apos;s build something great.
            </h2>
            <p className="text-lg opacity-90 mb-6">
              In-person in Miami and NYC. Remote across the rest of the USA,
              Europe, and the Middle East. Same fixed-price model everywhere.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Get a free quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  )
}

function LocationCard({
  loc,
}: {
  loc: (typeof locations)[number]
}) {
  return (
    <Link
      href={`/locations/${loc.slug}`}
      className="group rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-dark-card hover:border-primary-500 hover:shadow-2xl transition-all flex flex-col"
    >
      <div className="relative aspect-[16/9] bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <Image
          src={loc.image}
          alt={loc.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              loc.tier === 'in-person'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-900 text-white'
            }`}
          >
            {loc.tier === 'in-person' ? 'In-person' : 'Remote'}
          </span>
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary-500">
          {loc.displayName}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
          {loc.subhead}
        </p>
        <div className="text-xs text-gray-500 mb-4">
          Including:{' '}
          {loc.neighborhoods.slice(0, 4).join(', ')}
          {loc.neighborhoods.length > 4 && '…'}
        </div>
        <span className="mt-auto inline-flex items-center gap-1 text-primary-500 font-semibold group-hover:gap-2 transition-all">
          See {loc.shortName} services <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  )
}
