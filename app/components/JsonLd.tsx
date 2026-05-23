import React from 'react'

/**
 * Render one or many JSON-LD blocks. Server component — safe to use on any page.
 *
 *   <JsonLd data={organizationSchema} />
 *   <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const blocks = Array.isArray(data) ? data : [data]
  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  )
}
