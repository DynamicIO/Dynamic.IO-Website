/**
 * App Router `loading.tsx` — automatically wraps every route in a Suspense
 * boundary. Shown while a new page's data / RSC streams in.
 *
 * Most of our pages are statically pre-rendered, so this fallback is rarely
 * visible. Kept intentionally lightweight (no heavy framer-motion) so the
 * transition feels instant.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading page"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white/70 dark:bg-dark-bg/70 backdrop-blur-sm"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-gray-700" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary-500 border-r-primary-500 animate-spin" />
        </div>
        <span className="sr-only">Loading…</span>
      </div>
    </div>
  )
}
