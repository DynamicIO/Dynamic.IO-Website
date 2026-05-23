import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowRight, Clock, Calendar, ArrowLeft } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Breadcrumbs from '../../components/Breadcrumbs'
import FAQ from '../../components/FAQ'
import { JsonLd } from '../../components/JsonLd'
import {
  blogPosts,
  getPostBySlug,
  getRelatedPosts,
  type BlogBlock,
} from '@/lib/blog'
import {
  webPageSchema,
  breadcrumbSchema,
  blogPostingSchema,
  faqPageSchema,
} from '@/lib/schema'
import { siteConfig } from '@/lib/seo'

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const post = getPostBySlug(params.slug)
  if (!post) return {}
  const canonical = `/blog/${post.slug}`
  return {
    title: post.metaTitle ?? post.title,
    description: post.metaDescription ?? post.description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      title: post.metaTitle ?? post.title,
      description: post.metaDescription ?? post.description,
      url: canonical,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: post.cover, alt: post.coverAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle ?? post.title,
      description: post.metaDescription ?? post.description,
      images: [post.cover],
    },
  }
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string }
}) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]

  const related = getRelatedPosts(post.slug)

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: `/blog/${post.slug}`,
            title: post.metaTitle ?? post.title,
            description: post.metaDescription ?? post.description,
          }),
          breadcrumbSchema(breadcrumbs),
          blogPostingSchema(post),
          ...(post.faqs?.length ? [faqPageSchema(post.faqs)] : []),
        ]}
      />
      <Navbar />

      <article className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <header className="mt-8 mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs font-semibold text-primary-500 uppercase tracking-wide"
                >
                  {t}
                </span>
              ))}
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight mb-5">
              {post.title}
            </h1>

            {/* Answer-first lead */}
            <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-6">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 border-t border-b border-gray-200 dark:border-gray-800 py-4">
              <span className="font-semibold text-gray-700 dark:text-gray-300">
                {post.author}
              </span>
              <span>·</span>
              <span>{post.authorRole}</span>
              <span>·</span>
              <time
                dateTime={post.date}
                className="inline-flex items-center gap-1"
              >
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readingMinutes} min read
              </span>
            </div>
          </header>

          <figure className="relative aspect-[16/9] mb-10 rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
            <Image
              src={post.cover}
              alt={post.coverAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </figure>

          <div className="space-y-5">
            {post.body.map((block, i) => (
              <BlogBlockRenderer key={i} block={block} />
            ))}
          </div>

          {/* Author / share footer */}
          <footer className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-8">
            <div className="rounded-2xl bg-gray-50 dark:bg-dark-card p-6">
              <div className="font-semibold text-gray-900 dark:text-white">
                Written by the {siteConfig.name} team
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 mb-3">
                {siteConfig.name} is a premium web development agency in Miami,
                FL. We build fast, SEO-optimized websites, mobile apps, and 3D
                web experiences.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-primary-500 font-semibold hover:gap-2 transition-all"
              >
                More about us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </footer>
        </div>

        {post.faqs?.length ? (
          <FAQ faqs={post.faqs} heading="Frequently asked questions" />
        ) : null}

        {related.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Related articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="rounded-xl bg-white dark:bg-dark-card p-5 border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow group"
                >
                  <div className="text-xs font-semibold text-primary-500 uppercase mb-1">
                    {p.tags[0]}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 mb-1 line-clamp-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                    {p.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:gap-3 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> All posts
          </Link>
        </div>
      </article>

      <Footer />
    </main>
  )
}

function BlogBlockRenderer({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
          {block.text}
        </p>
      )
    case 'h2':
      return (
        <h2
          id={block.id}
          className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-10 mb-3"
        >
          {block.text}
        </h2>
      )
    case 'h3':
      return (
        <h3
          id={block.id}
          className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-2"
        >
          {block.text}
        </h3>
      )
    case 'ul':
      return (
        <ul className="list-disc pl-6 space-y-2 text-gray-800 dark:text-gray-200">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol className="list-decimal pl-6 space-y-2 text-gray-800 dark:text-gray-200">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      )
    case 'quote':
      return (
        <blockquote className="border-l-4 border-primary-500 pl-4 italic text-gray-700 dark:text-gray-300">
          {block.text}
          {block.cite && (
            <footer className="text-sm not-italic text-gray-500 mt-1">
              — {block.cite}
            </footer>
          )}
        </blockquote>
      )
    case 'code':
      return (
        <pre className="bg-gray-900 text-gray-100 rounded-xl p-4 overflow-x-auto text-sm">
          <code>{block.code}</code>
        </pre>
      )
    case 'image':
      return (
        <figure className="my-6">
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 768px"
            />
          </div>
          {block.caption && (
            <figcaption className="text-center text-sm text-gray-500 mt-2">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )
    case 'cta':
      return (
        <div className="my-8 rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 text-white p-6 text-center">
          <p className="text-lg font-semibold mb-3">{block.text}</p>
          <Link
            href={block.href}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            {block.label}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )
    default:
      return null
  }
}
