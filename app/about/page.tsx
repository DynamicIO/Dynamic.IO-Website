import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Award, Users, TrendingUp, CheckCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Breadcrumbs from '../components/Breadcrumbs'
import FAQ from '../components/FAQ'
import { JsonLd } from '../components/JsonLd'
import {
  webPageSchema,
  breadcrumbSchema,
  faqPageSchema,
  organizationSchema,
} from '@/lib/schema'
import { siteConfig } from '@/lib/seo'
import { services } from '@/lib/services'

const title = 'About Dynamic.IO — Miami Web Development & Mobile App Agency'
const description =
  'Dynamic.IO is a Miami, FL web development and mobile app agency founded in 2019. Serving Miami-Dade, Broward, and Palm Beach counties — plus remote clients nationwide.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    title,
    description,
    url: '/about',
  },
}

const stats = [
  { icon: CheckCircle, label: 'Projects shipped', value: '100+' },
  { icon: Users, label: 'Happy clients', value: '25+' },
  { icon: TrendingUp, label: 'Avg. client growth', value: '300%' },
  { icon: Award, label: 'Years in business', value: '5+' },
]

const timeline = [
  { year: '2019', event: 'Founded Dynamic.IO', description: 'Started with a vision to revolutionize web development.' },
  { year: '2020', event: 'First major client', description: 'Delivered our first enterprise-level project.' },
  { year: '2021', event: 'Team expansion', description: 'Grew to a team of talented developers and designers.' },
  { year: '2022', event: 'Specialization', description: 'Focused on Next.js, React Native, and 3D web.' },
  { year: '2023', event: 'Global reach', description: 'Expanded to serve clients in the US, EU, and Middle East.' },
  { year: '2024', event: 'AI integration', description: 'Built our first AI-powered customer-facing tools.' },
  { year: '2026', event: 'SEO + content engine', description: 'Launched our content engine, blog, and a refreshed multi-page site.' },
]

const values = [
  {
    title: 'Performance first',
    body: 'We ship sites that hit 95+ Lighthouse on launch and stay there with monitoring and alerts.',
  },
  {
    title: 'Senior engineers only',
    body: 'No juniors on your project. Every line of code is written and reviewed by a senior engineer.',
  },
  {
    title: 'Fixed-price proposals',
    body: 'You always know what you are paying before we start. No surprise invoices.',
  },
  {
    title: 'Long-term partners',
    body: 'Most clients stay with us for years through new launches, redesigns, and growth experiments.',
  },
]

const faqs = [
  {
    question: 'Where is Dynamic.IO based?',
    answer:
      'Dynamic.IO is headquartered in Miami, FL and serves clients across the United States, Europe, and the Middle East.',
  },
  {
    question: 'How big is the Dynamic.IO team?',
    answer:
      'We are a senior boutique team of designers, full-stack engineers, and strategists. Every project is staffed with the exact specialists it needs and led by a single point of contact.',
  },
  {
    question: 'What industries do you work with?',
    answer:
      'We work with SaaS, e-commerce, fintech, education, healthcare, hospitality, real estate, and creator brands. We particularly enjoy projects that require strong performance and SEO.',
  },
  {
    question: 'Do you sign NDAs?',
    answer: 'Yes. We are happy to sign mutual NDAs before any discovery call.',
  },
]

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ]

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: '/about',
            title,
            description,
            type: 'AboutPage',
          }),
          breadcrumbSchema(breadcrumbs),
          organizationSchema(),
          faqPageSchema(faqs),
        ]}
      />
      <Navbar />

      <article className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <header className="mt-8 mb-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                About <span className="text-primary-500">{siteConfig.name}</span>
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-4">
                Dynamic.IO is a premium web development agency based in Miami,
                FL, founded in 2019. We design, build, and grow websites,
                mobile applications, and 3D web experiences for ambitious
                businesses around the world.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Our work blends performance engineering, conversion-focused
                design, and SEO from day one — so the sites and apps we ship
                rank, convert, and scale.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-gray-50 dark:bg-dark-card p-6 text-center"
                >
                  <div className="inline-flex w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full items-center justify-center mb-3">
                    <s.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {s.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </header>

          {/* Values */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              How we work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-dark-card p-6"
                >
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {v.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">{v.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Timeline */}
          <section aria-labelledby="timeline-heading" className="mb-20">
            <h2
              id="timeline-heading"
              className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10"
            >
              Our Journey
            </h2>
            <div className="relative max-w-3xl mx-auto border-l-2 border-primary-500/30 pl-8 space-y-8">
              {timeline.map((item) => (
                <div key={item.year} className="relative">
                  <div className="absolute -left-[42px] top-1 w-4 h-4 bg-primary-500 rounded-full ring-4 ring-white dark:ring-dark-bg" />
                  <div className="text-sm font-bold text-primary-500 uppercase tracking-wide">
                    {item.year}
                  </div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {item.event}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Service preview */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              What we offer
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {services.slice(0, 8).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-xl border border-gray-200 dark:border-gray-800 p-5 hover:border-primary-500 hover:shadow-md transition-all group"
                >
                  <div className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 mb-1">
                    {s.title}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {s.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <FAQ faqs={faqs} heading="About Dynamic.IO — FAQs" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 text-white p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-3">Let&apos;s build something amazing</h2>
            <p className="text-lg opacity-90 mb-6">
              We typically reply to new inquiries within 48 hours.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Start a conversation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
