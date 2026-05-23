import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo'
import { services } from '@/lib/services'
import { blogPosts } from '@/lib/blog'
import { locations } from '@/lib/locations'
import { projects } from './data/projects'

/**
 * App Router sitemap. Next.js serves this at /sitemap.xml automatically.
 * Every new service / project / blog post is picked up without code changes
 * because the loops below read from the central data files.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: 'weekly', priority: 1.0, lastModified },
    { url: `${siteUrl}/about`, changeFrequency: 'monthly', priority: 0.8, lastModified },
    { url: `${siteUrl}/services`, changeFrequency: 'monthly', priority: 0.9, lastModified },
    { url: `${siteUrl}/locations`, changeFrequency: 'monthly', priority: 0.9, lastModified },
    { url: `${siteUrl}/projects`, changeFrequency: 'weekly', priority: 0.9, lastModified },
    { url: `${siteUrl}/blog`, changeFrequency: 'weekly', priority: 0.9, lastModified },
    { url: `${siteUrl}/contact`, changeFrequency: 'monthly', priority: 0.7, lastModified },
  ]

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${siteUrl}/services/${s.slug}`,
    changeFrequency: 'monthly',
    priority: 0.85,
    lastModified,
  }))

  const locationRoutes: MetadataRoute.Sitemap = locations.map((l) => ({
    url: `${siteUrl}/locations/${l.slug}`,
    changeFrequency: 'monthly',
    priority: l.tier === 'in-person' ? 0.9 : 0.85,
    lastModified,
  }))

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${siteUrl}/projects/${p.id}`,
    changeFrequency: 'monthly',
    priority: 0.65,
    lastModified,
  }))

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${siteUrl}/blog/${p.slug}`,
    changeFrequency: 'monthly',
    priority: 0.75,
    lastModified: new Date(p.updated ?? p.date),
  }))

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...projectRoutes,
    ...blogRoutes,
  ]
}
