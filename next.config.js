/** @type {import('next').NextConfig} */
const nextConfig = {
  // Consistent canonical URLs (no trailing slash). Next.js will 308 redirect
  // /about/ -> /about, eliminating duplicate-content issues.
  trailingSlash: false,

  // Long-term caching for hashed Next assets; sensible defaults for everything else.
  poweredByHeader: false,
  compress: true,

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'via.placeholder.com' },
    ],
  },

  /**
   * 301 redirects — domain canonicalization + legacy URL clean-up.
   *
   * Domain rules: redirect every non-www and the .vercel.app alias to the
   * primary domain (www.dynamicio.net) so all SEO authority consolidates
   * on one URL. Note: Vercel also applies its own domain redirect at the
   * edge before Next.js even runs, but this acts as a belt-and-suspenders
   * fallback for any proxied or custom-origin requests.
   */
  async redirects() {
    return [
      // Canonical domain — redirect apex and .vercel.app alias to www
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'dynamicio.net' }],
        destination: 'https://www.dynamicio.net/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'dynamicio.vercel.app' }],
        destination: 'https://www.dynamicio.net/:path*',
        permanent: true,
      },
      // Old SPA-style anchor URLs
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      // Service section aliases — keyword-rich SEO redirects
      { source: '/web-development', destination: '/services/web-development-company', permanent: true },
      { source: '/web-development-services', destination: '/services/web-development-company', permanent: true },
      { source: '/app-development', destination: '/services/mobile-application-company', permanent: true },
      { source: '/mobile-app-development', destination: '/services/mobile-application-company', permanent: true },
      { source: '/3d-development', destination: '/services/3d-web-development-company', permanent: true },
      { source: '/consulting', destination: '/services/technology-consulting-services', permanent: true },
      { source: '/services/web-development', destination: '/services/web-development-company', permanent: true },
      { source: '/services/app-development', destination: '/services/mobile-application-company', permanent: true },
      { source: '/services/mobile-app-development', destination: '/services/mobile-application-company', permanent: true },
      { source: '/services/3d-development', destination: '/services/3d-web-development-company', permanent: true },
      { source: '/services/consulting', destination: '/services/technology-consulting-services', permanent: true },
      // Hub aliases
      { source: '/portfolio', destination: '/projects', permanent: true },
      { source: '/work', destination: '/projects', permanent: true },
      { source: '/news', destination: '/blog', permanent: true },
      { source: '/articles', destination: '/blog', permanent: true },
    ]
  },

  /**
   * Security + SEO-friendly response headers.
   */
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            key: 'Link',
            value: [
              '<https://fonts.gstatic.com>; rel=preconnect; crossorigin',
              '<https://fonts.googleapis.com>; rel=preconnect',
              '<https://www.googletagmanager.com>; rel=preconnect',
            ].join(', '),
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }],
      },
    ]
  },
}

module.exports = nextConfig
