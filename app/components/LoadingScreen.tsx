'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

/**
 * Brand loading splash.
 *
 * Shows once per browser session (sessionStorage gate) so the very first
 * pageview gets a polished brand reveal, but subsequent page navigations and
 * page reloads inside the same tab/session feel instant.
 *
 * SEO-safe: this component is purely a client-side overlay. Crawlers render
 * the underlying HTML directly and never see this element.
 */

const SESSION_KEY = 'dyn-io-splash-shown'
const MIN_DISPLAY_MS = 2000 // minimum time the splash stays up
const MAX_DISPLAY_MS = 2000 // hard ceiling so it never hangs

export default function LoadingScreen() {
  const [mounted, setMounted] = useState(false)
  const [show, setShow] = useState(false)

  // Decide whether to show on mount. We default to NOT showing so SSR + first
  // paint never include the splash for crawlers / users who already saw it.
  useEffect(() => {
    setMounted(true)
    if (typeof window === 'undefined') return

    const alreadyShown = sessionStorage.getItem(SESSION_KEY)
    if (alreadyShown) return

    setShow(true)

    const start = Date.now()
    let cancelled = false

    const hide = () => {
      if (cancelled) return
      cancelled = true
      const elapsed = Date.now() - start
      const wait = Math.max(0, MIN_DISPLAY_MS - elapsed)
      window.setTimeout(() => {
        sessionStorage.setItem(SESSION_KEY, '1')
        setShow(false)
      }, wait)
    }

    if (document.readyState === 'complete') {
      hide()
    } else {
      window.addEventListener('load', hide, { once: true })
    }
    // Hard ceiling
    const ceiling = window.setTimeout(hide, MAX_DISPLAY_MS)

    return () => {
      window.removeEventListener('load', hide)
      window.clearTimeout(ceiling)
    }
  }, [])

  if (!mounted) return null

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loading-splash"
          role="status"
          aria-live="polite"
          aria-busy="true"
          aria-label="Loading Dynamic.IO"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-dark-bg dark:via-gray-900 dark:to-black overflow-hidden"
        >
          {/* Background orbs — match the Hero look */}
          <motion.div
            className="absolute top-1/4 -left-20 w-80 h-80 bg-primary-500/15 rounded-full blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />
          <motion.div
            className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl"
            animate={{ scale: [1.15, 1, 1.15], opacity: [0.7, 0.4, 0.7] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />

          {/* Logo + spinner stack */}
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative"
            >
              {/* Soft glow behind logo */}
              <div className="absolute inset-0 bg-primary-500/30 blur-2xl rounded-full" aria-hidden />

              <Image
                src="/logo.png"
                alt="Dynamic.IO"
                width={200}
                height={64}
                priority
                className="relative h-12 sm:h-14 w-auto"
              />
            </motion.div>

            {/* Animated ring spinner */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mt-10 relative w-14 h-14"
              aria-hidden
            >
              <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-gray-800" />
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary-500 border-r-primary-500"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-8 text-xs sm:text-sm tracking-[0.3em] uppercase text-gray-500 dark:text-gray-400"
            >
              Code <span className="text-primary-500">·</span> Design{' '}
              <span className="text-primary-500">·</span> Dominate
            </motion.p>
          </div>

          {/* Progress bar at the bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-200/40 dark:bg-gray-800/40 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 via-purple-500 to-primary-500"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          {/* Screen-reader-only label */}
          <span className="sr-only">Loading Dynamic.IO…</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
