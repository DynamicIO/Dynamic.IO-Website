import React from 'react'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { JsonLd } from './components/JsonLd'

const About = dynamic(() => import('./components/About'))
const Projects = dynamic(() => import('./components/Projects'))
const Services = dynamic(() => import('./components/Services'))
const Contact = dynamic(() => import('./components/Contact'))
const Footer = dynamic(() => import('./components/Footer'))
const FloatingParticles = dynamic(() => import('./components/FloatingParticles'), { ssr: false })
import { siteConfig, siteUrl } from '@/lib/seo'
import { services } from '@/lib/services'
import { blogPosts } from '@/lib/blog'
import { locations } from '@/lib/locations'
import {
  itemListSchema,
  webPageSchema,
} from '@/lib/schema'

const homeTitle = `Miami Web Development & Mobile App Agency | ${siteConfig.name}`
const homeDescription =
  'Dynamic.IO is a Miami, FL web development and mobile app agency. We build fast, SEO-optimized websites, iOS / Android apps, and 3D web experiences for South Florida businesses and clients nationwide.'

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: '/' },
  openGraph: {
    url: siteUrl,
    title: homeTitle,
    description: homeDescription,
  },
  twitter: {
    title: homeTitle,
    description: homeDescription,
  },
}

export default function Home() {
  const homeSchema = webPageSchema({
    path: '/',
    title: `${siteConfig.name} — Premium Web Development & Mobile App Agency`,
    description: siteConfig.longDescription,
  })

  const servicesList = itemListSchema(
    'Services offered by Dynamic.IO',
    services.map((s) => ({
      name: s.heading,
      path: `/services/${s.slug}`,
    })),
  )

  const recentPosts = blogPosts.slice(0, 3)

  return (
    <main
      id="main-content"
      className="relative min-h-screen bg-white dark:bg-dark-bg transition-colors duration-300 overflow-x-hidden w-full"
    >
      <JsonLd data={[homeSchema, servicesList]} />
      <FloatingParticles />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Services />

      {/* Answer-first SEO summary + internal links into every dedicated page */}
      <section
        aria-labelledby="quick-answers-heading"
        className="py-20 bg-white dark:bg-dark-bg"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              id="quick-answers-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            >
              What Dynamic.IO does, in one minute
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Dynamic.IO is a{' '}
              <strong className="text-gray-900 dark:text-white">
                web development and mobile app agency in Miami, FL
              </strong>{' '}
              that builds high-performance websites, iOS and Android apps, 3D
              web experiences, and provides senior-level technology consulting.
              We meet clients <strong>in person</strong> across South Florida
              and New York City, and serve the rest of the USA, Europe, and the
              Middle East <strong>fully remotely</strong>. Every service below
              has a dedicated page with pricing, FAQs, and our process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-dark-card p-5 hover:border-primary-500 hover:shadow-lg transition-all"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary-500">
                  {s.heading}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                  {s.shortDescription}
                </p>
                <span className="inline-flex items-center gap-1 text-sm text-primary-500 font-medium">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/about"
              className="rounded-xl bg-gradient-to-br from-primary-500 to-cyan-500 p-6 text-white hover:shadow-xl transition-shadow"
            >
              <div className="text-sm uppercase tracking-wide opacity-80 mb-1">
                About
              </div>
              <div className="text-xl font-bold mb-2">
                Who we are & why clients choose us
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium">
                Read our story <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/projects"
              className="rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 p-6 text-white hover:shadow-xl transition-shadow"
            >
              <div className="text-sm uppercase tracking-wide opacity-80 mb-1">
                Projects
              </div>
              <div className="text-xl font-bold mb-2">
                30+ shipped websites, apps & tools
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium">
                See the portfolio <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/blog"
              className="rounded-xl bg-gradient-to-br from-orange-500 to-red-500 p-6 text-white hover:shadow-xl transition-shadow"
            >
              <div className="text-sm uppercase tracking-wide opacity-80 mb-1">
                Blog
              </div>
              <div className="text-xl font-bold mb-2">
                Web dev, SEO & performance insights
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium">
                Read the blog <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Locations we serve */}
      <section
        aria-labelledby="locations-heading"
        className="py-20 bg-white dark:bg-dark-bg"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              id="locations-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Web & app development, wherever you build
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              In-person in <strong>Miami</strong> and <strong>New York City</strong>.
              Remote across the rest of the <strong>USA</strong>,{' '}
              <strong>Europe</strong>, and the <strong>Middle East</strong>.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-dark-card p-4 text-center hover:border-primary-500 hover:shadow-md transition-all"
              >
                <div className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500">
                  {loc.shortName}
                </div>
                <div className="text-xs text-gray-500">
                  {loc.region} · {loc.tier === 'in-person' ? 'In-person' : 'Remote'}
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1 text-primary-500 font-semibold hover:gap-2 transition-all"
            >
              See all service areas <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest from the blog */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Latest from the blog
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Practical guides on web development, SEO, and performance.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-primary-500 font-semibold hover:gap-2 transition-all"
            >
              All posts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl bg-white dark:bg-dark-card p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-800"
              >
                <div className="text-xs uppercase tracking-wide text-primary-500 font-semibold mb-2">
                  {post.tags[0]}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-3">
                  {post.description}
                </p>
                <div className="text-xs text-gray-500">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}{' '}
                  · {post.readingMinutes} min read
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}
