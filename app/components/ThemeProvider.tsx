'use client'

import React, { useEffect } from 'react'

/**
 * Forces dark mode site-wide. The `dark` class is applied to the root
 * element on mount and never removed. Light mode is not offered.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add('dark')
    localStorage.removeItem('theme')
  }, [])

  return <div className="dark">{children}</div>
}
