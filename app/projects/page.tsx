import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Breadcrumbs from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { projects, categoryLabels } from '../data/projects'
import {
  webPageSchema,
  breadcrumbSchema,
  itemListSchema,
} from '@/lib/schema'

const title = 'Portfolio — Websites, Apps, Games & Web Tools'
const description =
  'Browse 30+ shipped Dynamic.IO projects: websites, mobile apps, browser extensions, 3D experiences, web tools, and games.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/projects' },
  openGraph: { title, description, url: '/projects' },
}

export default function ProjectsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
  ]

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: '/projects',
            title,
            description,
            type: 'CollectionPage',
          }),
          breadcrumbSchema(breadcrumbs),
          itemListSchema(
            'Dynamic.IO portfolio',
            projects.map((p) => ({
              name: p.title,
              path: `/projects/${p.id}`,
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
              Our <span className="text-primary-500">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-200 max-w-3xl leading-relaxed">
              Dynamic.IO has shipped {projects.length}+ public projects across
              websites, mobile applications, web tools, browser extensions,
              and games. Tap any card to read the full case study.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-dark-card shadow-md hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-800"
              >
                <div className="relative bg-gray-100 dark:bg-gray-800 aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${categoryLabels[project.category]} by Dynamic.IO`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium text-white ${
                        project.category === 'website'
                          ? 'bg-blue-500'
                          : project.category === 'webtool'
                          ? 'bg-orange-500'
                          : project.category === 'game'
                          ? 'bg-red-500'
                          : project.category === 'app'
                          ? 'bg-green-500'
                          : 'bg-purple-500'
                      }`}
                    >
                      {categoryLabels[project.category]}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500">
                    {project.title}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-primary-500 font-semibold">
                    Read case study
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
