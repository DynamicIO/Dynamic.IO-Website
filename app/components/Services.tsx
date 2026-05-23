'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import {
  Code,
  Smartphone,
  Box,
  MessageCircle,
  Zap,
  Shield,
  Palette,
  Database,
  ArrowRight,
} from 'lucide-react'
import {
  primaryServices,
  additionalServices,
  type Service,
} from '@/lib/services'

const iconMap = {
  Code,
  Smartphone,
  Box,
  MessageCircle,
  Zap,
  Shield,
  Palette,
  Database,
}

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2
            id="services-heading"
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            Our <span className="text-primary-500">Services</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We offer comprehensive digital solutions tailored to your business
            needs — from concept to deployment and beyond. Tap any service to
            see a full breakdown, capabilities, FAQs, and pricing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {primaryServices.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              inView={inView}
              index={index}
              variant="primary"
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Additional Expertise
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                inView={inView}
                index={index}
                variant="additional"
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Let&apos;s discuss how we can bring your vision to life with our
              expertise and passion.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              Get Started Today
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  inView,
  index,
  variant,
}: {
  service: Service
  inView: boolean
  index: number
  variant: 'primary' | 'additional'
}) {
  const Icon = iconMap[service.icon]
  const isPrimary = variant === 'primary'

  if (isPrimary) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1 * index }}
      >
        <Link
          href={`/services/${service.slug}`}
          aria-label={`Learn more about ${service.heading}`}
          className="group block h-full"
        >
          <div className="relative bg-white dark:bg-dark-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2 overflow-hidden h-full">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
            />

            <div
              className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}
            >
              <Icon className="w-8 h-8 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary-500 transition-colors duration-300">
              {service.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              {service.shortDescription}
            </p>

            <ul className="space-y-2 mb-6">
              {service.features.slice(0, 4).map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full`}
                  />
                  <span className="text-gray-700 dark:text-gray-300">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <span className="inline-flex items-center gap-2 text-primary-500 font-semibold group-hover:gap-3 transition-all">
              Explore {service.navLabel.toLowerCase()} services
              <ArrowRight className="w-4 h-4" />
            </span>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
          </div>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.7 + 0.1 * index }}
    >
      <Link
        href={`/services/${service.slug}`}
        aria-label={`Learn more about ${service.heading}`}
        className="group block h-full text-center"
      >
        <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1 h-full">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>

          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            {service.title}
          </h4>

          <p className="text-sm text-gray-600 dark:text-gray-300">
            {service.shortDescription}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
