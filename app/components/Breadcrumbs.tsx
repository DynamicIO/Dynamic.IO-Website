import React from 'react'
import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'

export interface BreadcrumbItem {
  name: string
  path: string
}

/**
 * Visible breadcrumb trail. Pair with `breadcrumbSchema(items)` JSON-LD on the page.
 */
export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-sm text-gray-600 dark:text-gray-400"
    >
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <li key={item.path} className="flex items-center gap-2">
              {i === 0 && <Home className="w-3.5 h-3.5" aria-hidden />}
              {isLast ? (
                <span
                  aria-current="page"
                  className="text-gray-900 dark:text-white font-medium"
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="hover:text-primary-500 transition-colors"
                >
                  {item.name}
                </Link>
              )}
              {!isLast && (
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
