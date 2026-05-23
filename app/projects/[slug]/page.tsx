import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ExternalLink, ArrowRight } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Breadcrumbs from '../../components/Breadcrumbs'
import { JsonLd } from '../../components/JsonLd'
import {
  projects,
  getProjectBySlug,
  categoryLabels,
} from '../../data/projects'
import {
  webPageSchema,
  breadcrumbSchema,
  creativeWorkSchema,
} from '@/lib/schema'
import { absoluteUrl, siteConfig } from '@/lib/seo'
import { services } from '@/lib/services'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const project = getProjectBySlug(params.slug)
  if (!project) return {}
  const canonical = `/projects/${project.id}`
  const title = `${project.title} — Case Study`
  return {
    title,
    description: project.description,
    alternates: { canonical },
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.description,
      url: canonical,
      images: [{ url: project.image }],
    },
  }
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const project = getProjectBySlug(params.slug)
  if (!project) notFound()

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: project.title, path: `/projects/${project.id}` },
  ]

  const relatedProjects = projects
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 3)

  // Map project category to most relevant service for internal linking
  const relatedServiceSlug =
    project.category === 'app'
      ? 'mobile-application-company'
      : project.category === 'website'
      ? 'web-development-company'
      : project.category === 'game'
      ? '3d-web-development-company'
      : 'web-development-company'

  const relatedService = services.find((s) => s.slug === relatedServiceSlug)

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: `/projects/${project.id}`,
            title: `${project.title} — Case Study`,
            description: project.description,
          }),
          breadcrumbSchema(breadcrumbs),
          creativeWorkSchema({
            name: project.title,
            description: project.description,
            image: project.image,
            url: `/projects/${project.id}`,
            detailUrl: absoluteUrl(`/projects/${project.id}`),
          }),
        ]}
      />
      <Navbar />

      <article className="pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <header className="mt-8 mb-10">
            <div className="text-sm font-semibold text-primary-500 uppercase tracking-wide mb-3">
              {categoryLabels[project.category]}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-5">
              {project.title}
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-6">
              {project.description}
            </p>

            {project.url && project.url !== '#' && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-semibold transition-colors"
              >
                Visit live site
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </header>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-12">
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain"
              priority
            />
          </div>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="md:col-span-2 prose dark:prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                The project
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {project.description}
              </p>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-6 mb-2">
                What we delivered
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>Strategy, architecture, and technical scoping.</li>
                <li>Production-grade engineering with modern tooling.</li>
                <li>SEO-friendly structure with semantic HTML and metadata.</li>
                <li>Responsive UI tuned for performance on every device.</li>
                <li>Ongoing monitoring and iteration after launch.</li>
              </ul>
            </div>

            <aside className="rounded-2xl bg-gray-50 dark:bg-dark-card p-6 h-fit">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                Technologies
              </h3>
              <ul className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((t) => (
                  <li
                    key={t}
                    className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium"
                  >
                    {t}
                  </li>
                ))}
              </ul>

              {relatedService && (
                <>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    Service
                  </h3>
                  <Link
                    href={`/services/${relatedService.slug}`}
                    className="inline-flex items-center gap-1 text-primary-500 hover:underline"
                  >
                    {relatedService.heading}{' '}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </>
              )}
            </aside>
          </section>

          {relatedProjects.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">
                More {categoryLabels[project.category].toLowerCase()} projects
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedProjects.map((p) => (
                  <Link
                    key={p.id}
                    href={`/projects/${p.id}`}
                    className="group rounded-xl overflow-hidden bg-white dark:bg-dark-card border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-[4/3] bg-gray-100 dark:bg-gray-800">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-contain"
                      />
                    </div>
                    <div className="p-4">
                      <div className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500">
                        {p.title}
                      </div>
                      <div className="text-xs text-gray-500 line-clamp-2 mt-1">
                        {p.description}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="mt-16">
            <div className="rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 text-white p-8 md:p-10 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Want a project like {project.title}?
              </h2>
              <p className="opacity-90 mb-5">
                Tell us your goals and we will send a fixed-price proposal
                within 48 hours.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Start your project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  )
}
