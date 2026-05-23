import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo'

/**
 * App Router robots.txt. Served at /robots.txt automatically.
 *
 *  - Allows every well-behaved bot to crawl everything.
 *  - Blocks Next.js internals (/api, /_next).
 *  - Points to both the XML sitemap and the llms.txt for AI crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
