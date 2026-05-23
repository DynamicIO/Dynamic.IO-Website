import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Breadcrumbs from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { blogPosts, allBlogTags } from '@/lib/blog'
import {
  webPageSchema,
  breadcrumbSchema,
  itemListSchema,
} from '@/lib/schema'
import { siteConfig, siteUrl } from '@/lib/seo'

const title = 'Blog — Web Development, SEO & Performance Insights'
const description =
  'Dynamic.IO blog: practical guides on Next.js, SEO, Core Web Vitals, mobile development, and the business of software.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: { title, description, url: '/blog' },
}

export default function BlogIndexPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${siteUrl}/blog#blog`,
    url: `${siteUrl}/blog`,
    name: `${siteConfig.name} Blog`,
    description,
    publisher: { '@id': `${siteUrl}#organization` },
    blogPost: blogPosts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${siteUrl}/blog/${p.slug}`,
      datePublished: p.date,
      dateModified: p.updated ?? p.date,
    })),
  }

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: '/blog',
            title,
            description,
            type: 'CollectionPage',
          }),
          breadcrumbSchema(breadcrumbs),
          blogSchema,
          itemListSchema(
            'Dynamic.IO blog posts',
            blogPosts.map((p) => ({
              name: p.title,
              path: `/blog/${p.slug}`,
            })),
          ),
        ]}
      />
      <Navbar />

      <article className="pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <header className="mt-8 mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="text-primary-500">Blog</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-200 max-w-3xl leading-relaxed">
              Practical guides from the Dynamic.IO team on Next.js, SEO, Core
              Web Vitals, mobile development, and the business of software.
              New posts roughly every month.
            </p>

            {allBlogTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {allBlogTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-dark-card border border-gray-100 dark:border-gray-800 shadow-md hover:shadow-2xl transition-all"
              >
                <div className="relative aspect-[16/9] bg-gray-100 dark:bg-gray-800">
                  <Image
                    src={post.cover}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="text-xs font-semibold text-primary-500 uppercase tracking-wide"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                    {post.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readingMinutes} min
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 text-white p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-3">
              Want these in your inbox?
            </h2>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Subscribe to our monthly newsletter for new posts, case studies,
              and tactical web tips. No spam, ever.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Subscribe
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
