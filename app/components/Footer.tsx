'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Linkedin, Mail, Heart, Github, Twitter } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { services } from '@/lib/services'
import { siteConfig } from '@/lib/seo'
import { blogPosts } from '@/lib/blog'
import { locations } from '@/lib/locations'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/company/dynamic-io', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/dynamic-io', label: 'GitHub' },
    { icon: Twitter, href: 'https://twitter.com/dynamic_io', label: 'Twitter' },
    { icon: Mail, href: `mailto:${siteConfig.email}`, label: 'Email' },
  ]

  const companyLinks = [
    { name: 'About', href: '/about' },
    { name: 'Locations', href: '/locations' },
    { name: 'Projects', href: '/projects' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ]

  const recentPosts = blogPosts.slice(0, 3)

  return (
    <footer className="bg-gray-900 dark:bg-black text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Link href="/" aria-label="Dynamic.IO home" className="flex items-center gap-2 mb-6">
              <Image
                src="/logo.png"
                alt="Dynamic.IO Logo"
                width={150}
                height={50}
                className="h-10 w-auto"
              />
            </Link>

            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Dynamic.IO is a premium web development agency in Miami, FL, building high-performance
              websites, mobile applications, 3D web experiences, and providing strategic technology
              consulting for businesses that want to scale.
            </p>

            <div className="text-sm text-gray-400 space-y-1 mb-6">
              <div>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary-400">
                  {siteConfig.email}
                </a>
              </div>
              <div>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-primary-400">
                  {siteConfig.phoneDisplay}
                </a>
              </div>
              <div>
                {siteConfig.address.city}, {siteConfig.address.region}, {siteConfig.address.country}
              </div>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 hover:bg-primary-500 rounded-lg flex items-center justify-center transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-lg font-semibold mb-6">Services</h2>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-lg font-semibold mb-6">Company</h2>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/sitemap.xml"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                >
                  Sitemap
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Locations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            viewport={{ once: true }}
          >
            <h2 className="text-lg font-semibold mb-6">Locations</h2>
            <ul className="space-y-3">
              {locations.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                  >
                    {loc.shortName}, {loc.region}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/locations"
                  className="text-primary-400 hover:text-primary-300 transition-colors duration-300 font-semibold"
                >
                  All service areas →
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Recent posts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h2 className="text-lg font-semibold mb-6">From the blog</h2>
            <ul className="space-y-4">
              {recentPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block text-sm"
                  >
                    <span className="block text-gray-300 group-hover:text-primary-400 transition-colors leading-snug">
                      {post.title}
                    </span>
                    <span className="block text-xs text-gray-500 mt-1">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Service area — local SEO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-800"
        >
          <h2 className="text-lg font-semibold mb-3">
            Serving Miami, NYC & beyond
          </h2>
          <p className="text-gray-400 text-sm max-w-3xl mb-3">
            {siteConfig.name} is headquartered in {siteConfig.address.city},{' '}
            {siteConfig.address.region}, with in-person service across
            Miami-Dade, Broward, and Palm Beach counties — plus remote-served
            clients in New York City (Manhattan, Brooklyn, Queens) and across
            the US.
          </p>
          <ul className="flex flex-wrap gap-2 text-xs">
            {siteConfig.serviceAreas.map((area) => {
              const matchedSlug = locations.find(
                (l) =>
                  l.shortName.toLowerCase() === area.toLowerCase() ||
                  l.displayName.toLowerCase().startsWith(area.toLowerCase()),
              )?.slug
              if (matchedSlug) {
                return (
                  <li key={area}>
                    <Link
                      href={`/locations/${matchedSlug}`}
                      className="inline-block px-3 py-1 rounded-full bg-gray-800 text-gray-300 hover:bg-primary-500 hover:text-white transition-colors"
                    >
                      {area}
                    </Link>
                  </li>
                )
              }
              return (
                <li
                  key={area}
                  className="px-3 py-1 rounded-full bg-gray-800 text-gray-300"
                >
                  {area}
                </li>
              )
            })}
          </ul>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <h2 className="text-xl font-semibold mb-2">Stay updated</h2>
              <p className="text-gray-300 max-w-md">
                Web development trends, SEO insights, and case studies — once a month, no spam.
              </p>
            </div>

            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary-500 hover:bg-primary-600 rounded-lg font-semibold transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} {siteConfig.legalName}. All rights reserved.
            </p>

            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <span>Made with</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-red-500 fill-current" />
              </motion.span>
              <span>by</span>
              <Link href="/" className="text-primary-500 hover:underline">
                {siteConfig.name}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.6, 0.3, 0.6] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </footer>
  )
}
