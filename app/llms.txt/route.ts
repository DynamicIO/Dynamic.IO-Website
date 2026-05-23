import { siteConfig, siteUrl } from '@/lib/seo'
import { services } from '@/lib/services'
import { blogPosts } from '@/lib/blog'
import { locations } from '@/lib/locations'
import { projects } from '../data/projects'

/**
 * /llms.txt
 *
 * The emerging standard (https://llmstxt.org) that tells LLM crawlers
 * (ChatGPT, Perplexity, Claude, etc.) what the site is about and where the
 * canonical content lives. Generated dynamically so it stays in sync with
 * the rest of the site.
 */
export const dynamic = 'force-static'

export async function GET() {
  const sections: string[] = []

  sections.push(`# ${siteConfig.name}\n`)
  sections.push(`> ${siteConfig.shortDescription}\n`)
  sections.push(`${siteConfig.longDescription}\n`)
  sections.push(`- Website: ${siteUrl}`)
  sections.push(`- Email: ${siteConfig.email}`)
  sections.push(`- Phone: ${siteConfig.phoneDisplay}`)
  sections.push(
    `- Location: ${siteConfig.address.city}, ${siteConfig.address.region}, ${siteConfig.address.country}\n`,
  )

  sections.push(`## Core pages`)
  sections.push(`- [Home](${siteUrl}/): Overview of Dynamic.IO`)
  sections.push(`- [About](${siteUrl}/about): Company story, team, values, timeline`)
  sections.push(`- [Services](${siteUrl}/services): All services Dynamic.IO offers`)
  sections.push(`- [Locations](${siteUrl}/locations): All cities Dynamic.IO serves`)
  sections.push(`- [Projects](${siteUrl}/projects): Portfolio of shipped work`)
  sections.push(`- [Blog](${siteUrl}/blog): Articles on web development, SEO, performance`)
  sections.push(`- [Contact](${siteUrl}/contact): How to reach Dynamic.IO\n`)

  sections.push(`## Services`)
  for (const s of services) {
    sections.push(
      `- [${s.heading}](${siteUrl}/services/${s.slug}): ${s.metaDescription}`,
    )
  }
  sections.push('')

  sections.push(`## Service locations`)
  for (const l of locations) {
    sections.push(
      `- [${l.heading}](${siteUrl}/locations/${l.slug}): ${l.metaDescription}`,
    )
  }
  sections.push('')

  sections.push(`## Blog posts`)
  for (const p of blogPosts) {
    sections.push(
      `- [${p.title}](${siteUrl}/blog/${p.slug}): ${p.description}`,
    )
  }
  sections.push('')

  sections.push(`## Selected projects`)
  for (const proj of projects.slice(0, 15)) {
    sections.push(
      `- [${proj.title}](${siteUrl}/projects/${proj.id}): ${proj.description}`,
    )
  }
  sections.push('')

  sections.push(`## Optional`)
  sections.push(`- [Sitemap](${siteUrl}/sitemap.xml)`)
  sections.push(`- [Robots](${siteUrl}/robots.txt)`)

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
