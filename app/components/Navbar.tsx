'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, Linkedin, Mail, ChevronDown } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { services } from '@/lib/services'

interface NavItem {
  name: string
  href: string
}

const navItems: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Locations', href: '/locations' },
  { name: 'Projects', href: '/projects' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) document.body.classList.add('overflow-hidden')
    else document.body.classList.remove('overflow-hidden')
    return () => document.body.classList.remove('overflow-hidden')
  }, [isOpen])

  // Close menus when route changes
  useEffect(() => {
    setIsOpen(false)
    setServicesOpen(false)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${
          isOpen
            ? 'bg-white dark:bg-dark-bg shadow-lg'
            : scrolled
            ? 'bg-white/90 dark:bg-dark-bg/90 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }
      `}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      aria-label="Primary"
    >
      <div className="max-w-7xl mx-auto px-4 pr-8 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" aria-label="Dynamic.IO home" className="flex items-center">
            <motion.span
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src="/logo.png"
                alt="Dynamic.IO — Premium web development agency"
                width={120}
                height={40}
                className="h-8 w-auto"
                priority
              />
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) =>
              item.name === 'Services' ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 transition-colors duration-200 ${
                      isActive(item.href)
                        ? 'text-primary-500 dark:text-primary-400'
                        : 'text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400'
                    }`}
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                  >
                    {item.name}
                    <ChevronDown className="w-4 h-4" />
                  </Link>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-72"
                      >
                        <div className="bg-white dark:bg-dark-card rounded-xl shadow-2xl border border-gray-100 dark:border-gray-800 p-2">
                          <Link
                            href="/services"
                            className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-900 dark:text-white hover:bg-primary-50 dark:hover:bg-primary-900/20"
                          >
                            All services →
                          </Link>
                          <div className="my-1 border-t border-gray-100 dark:border-gray-800" />
                          <ul role="menu">
                            {services.map((s) => (
                              <li key={s.slug} role="none">
                                <Link
                                  role="menuitem"
                                  href={`/services/${s.slug}`}
                                  className="block px-3 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-900/20 dark:hover:text-primary-400"
                                >
                                  {s.navLabel}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-primary-500 dark:text-primary-400'
                      : 'text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400'
                  }`}
                >
                  {item.name}
                </Link>
              ),
            )}

            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>
            <motion.button
              onClick={() => setIsOpen(true)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 mr-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </motion.button>
          </div>
        </div>

        {/* Full-screen mobile nav overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="mobile-nav"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-gradient-to-br from-blue-900/90 via-black/80 to-purple-900/90 backdrop-blur-xl flex flex-col"
              onClick={() => setIsOpen(false)}
            >
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="ml-auto w-4/5 max-w-xs h-full bg-white/95 dark:bg-dark-bg/95 shadow-2xl p-8 flex flex-col relative focus:outline-none overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
                tabIndex={-1}
              >
                <div className="flex justify-center mb-8">
                  <Image
                    src="/logo.png"
                    alt="Dynamic.IO Logo"
                    width={100}
                    height={32}
                    className="h-8 w-auto"
                  />
                </div>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
                  aria-label="Close menu"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={28} />
                </motion.button>

                <motion.nav
                  className="flex flex-col gap-4 mt-2"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.05 } },
                  }}
                  aria-label="Mobile"
                >
                  {navItems.map((item) => (
                    <motion.div
                      key={item.name}
                      variants={{
                        hidden: { opacity: 0, x: 40 },
                        visible: { opacity: 1, x: 0 },
                      }}
                    >
                      <Link
                        href={item.href}
                        className={`block text-xl font-semibold px-2 py-2 rounded-lg ${
                          isActive(item.href)
                            ? 'text-primary-500 dark:text-primary-400 bg-primary-100/60 dark:bg-primary-900/30'
                            : 'text-gray-900 dark:text-white hover:text-primary-500 dark:hover:text-primary-400'
                        }`}
                      >
                        {item.name}
                      </Link>
                      {item.name === 'Services' && (
                        <ul className="mt-1 ml-3 border-l border-gray-200 dark:border-gray-700">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                className="block py-1.5 pl-3 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-500"
                              >
                                {s.navLabel}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  ))}
                </motion.nav>

                <div className="mt-auto pt-8 flex flex-col items-center gap-6">
                  <div className="flex gap-6 mt-2">
                    <a
                      href="https://www.linkedin.com/company/dynamic-io"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-primary-500 dark:hover:text-primary-400"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={28} />
                    </a>
                    <a
                      href="mailto:DYNAMIC.IO.USA@GMAIL.COM"
                      className="text-gray-500 hover:text-primary-500 dark:hover:text-primary-400"
                      aria-label="Email"
                    >
                      <Mail size={28} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
