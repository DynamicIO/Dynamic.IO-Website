import React from 'react'
import type { Metadata } from 'next'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Contact from '../components/Contact'
import Breadcrumbs from '../components/Breadcrumbs'
import FAQ from '../components/FAQ'
import { JsonLd } from '../components/JsonLd'
import {
  webPageSchema,
  breadcrumbSchema,
  organizationSchema,
  faqPageSchema,
} from '@/lib/schema'
import { siteConfig } from '@/lib/seo'

const title = 'Contact Dynamic.IO — Miami Web & App Development Agency'
const description =
  'Contact Dynamic.IO, a web and app development agency in Miami, FL. Email DYNAMIC.IO.USA@gmail.com or call (848) 285-2926. Free 30-minute discovery calls, replies within 48 hours.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title, description, url: '/contact' },
}

const faqs = [
  {
    question: 'What is the fastest way to reach Dynamic.IO?',
    answer: `Email ${siteConfig.email} or call ${siteConfig.phoneDisplay}. We respond to all inquiries within 48 hours.`,
  },
  {
    question: 'Do you offer free consultations?',
    answer:
      'Yes. Every new client gets a free 30-minute discovery call so we can scope your project and propose a fixed price.',
  },
  {
    question: 'What information should I include in my inquiry?',
    answer:
      'Briefly describe your project goals, your timeline, and any technical constraints. Links to existing sites, designs, or competitors are very helpful.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. We work with clients across the US, EU, Middle East, and beyond. All communication is in English; we also speak Spanish and Arabic.',
  },
]

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <main id="main-content" className="min-h-screen bg-white dark:bg-dark-bg">
      <JsonLd
        data={[
          webPageSchema({
            path: '/contact',
            title,
            description,
            type: 'ContactPage',
          }),
          breadcrumbSchema(breadcrumbs),
          organizationSchema(),
          faqPageSchema(faqs),
        ]}
      />
      <Navbar />

      <div className="pt-32 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <header className="mt-8 mb-4">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Get in <span className="text-primary-500">Touch</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-200 max-w-3xl leading-relaxed">
              The fastest way to start is to send a short message describing
              your goals — we typically reply within 48 hours with next steps
              and a free 30-minute discovery call.
            </p>
          </header>
        </div>
      </div>

      <Contact />

      <FAQ faqs={faqs} heading="Contact — FAQs" />

      <Footer />
    </main>
  )
}
