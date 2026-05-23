import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  ArrowRight,
  Check,
  Code,
  Smartphone,
  Box,
  MessageCircle,
  Zap,
  Shield,
  Palette,
  Database,
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Breadcrumbs from '../../components/Breadcrumbs'
import FAQ from '../../components/FAQ'
import { JsonLd } from '../../components/JsonLd'
import {
  services,
  getServiceBySlug,
} from '@/lib/services'
import {
  serviceSchema,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from '@/lib/schema'
import { siteConfig } from '@/lib/seo'

const iconMap = {
  Code,
  Smartphone,
  Box,
  MessageCircle,
  Zap,
  Shield,
  Palette,
  Database,
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const service = getServiceBySlug(params.slug)
  if (!service) return {}

  const canonical = `/services/${service.slug}`
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: `${service.heading} | ${siteConfig.name}`,
      description: service.metaDescription,
      url: canonical,
      images: [{ url: service.image }],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.image],
    },
  }
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const service = getServiceBySlug(params.slug)
  if (!service) notFound()

  const Icon = iconMap[service.icon]
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ]

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 4)

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: `/services/${service.slug}`,
            title: service.metaTitle,
            description: service.metaDescription,
          }),
          breadcrumbSchema(breadcrumbs),
          serviceSchema(service),
          faqPageSchema(service.faqs),
        ]}
      />
      <Navbar />

      <article className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          {/* Hero */}
          <header className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} mb-6`}
              >
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                {service.heading}
              </h1>
              {/* Answer-first */}
              <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-6">
                {service.answerFirst}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-semibold transition-colors"
                >
                  Start a project <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500 rounded-full font-semibold transition-colors"
                >
                  Browse all services
                </Link>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-[4/3]">
              <Image
                src={service.image}
                alt={`Example of ${service.heading} work by Dynamic.IO`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </header>

          {/* Capabilities */}
          <section
            aria-labelledby="capabilities-heading"
            className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            <div>
              <h2
                id="capabilities-heading"
                className="text-3xl font-bold text-gray-900 dark:text-white mb-4"
              >
                What is included
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Every {service.title.toLowerCase()} engagement ships with these
                core capabilities. Custom additions are quoted during discovery.
              </p>
              <ul className="space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-800 dark:text-gray-200">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Our process
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                A predictable, milestone-based engagement so you always know
                what is shipping next.
              </p>
              <ol className="space-y-5">
                {service.process.map((step, i) => (
                  <li key={step.step} className="flex gap-4">
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br ${service.gradient} text-white font-bold flex items-center justify-center`}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {step.step}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Why us */}
          <section className="mt-20 rounded-2xl bg-gray-50 dark:bg-dark-card p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Why teams choose Dynamic.IO
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div>
                <div className="text-3xl font-bold text-primary-500 mb-1">100+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  shipped projects across web, mobile, and 3D
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-500 mb-1">95+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  average Lighthouse score on launch
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-500 mb-1">48h</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  average response time on new inquiries
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* FAQ */}
        <FAQ
          faqs={service.faqs}
          heading={`${service.title} — FAQs`}
          description="Answers to the most common questions we hear from clients."
        />

        {/* Related services */}
        <section
          aria-labelledby="related-services"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8"
        >
          <h2
            id="related-services"
            className="text-2xl font-bold text-gray-900 dark:text-white mb-6"
          >
            Related services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-xl border border-gray-200 dark:border-gray-800 p-5 hover:border-primary-500 hover:shadow-md transition-all group"
              >
                <div className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 mb-1">
                  {s.title}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  {s.shortDescription}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 text-white p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-3">
              Ready to start your {service.title.toLowerCase()} project?
            </h2>
            <p className="text-lg opacity-90 mb-6">
              Tell us about your goals — we typically reply within 48 hours
              with a fixed-price proposal.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Get a free quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </article>

      <Footer />
    </main>
  )
}
