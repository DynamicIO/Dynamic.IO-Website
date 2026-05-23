import React from 'react'
import Script from 'next/script'
import { siteConfig } from '@/lib/seo'

/**
 * Google Analytics 4 loader.
 *
 * Set NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX" in your hosting env to enable.
 * Renders nothing in development or when the ID is missing.
 */
export default function Analytics() {
  const gaId = siteConfig.gaId
  if (!gaId) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', {
            anonymize_ip: true,
            send_page_view: true
          });
        `}
      </Script>
    </>
  )
}
