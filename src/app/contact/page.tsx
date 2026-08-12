import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import ContactSection from '@/components/sections/ContactSection'
import EngagementSection from '@/components/sections/EngagementSection'
import FaqSection from '@/components/sections/FaqSection'
import JsonLd from '@/components/seo/JsonLd'
import { company } from '@/config/site'
import { breadcrumbJsonLd, canonical, faqJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Contact Our Digital Agency',
  description:
    'Tell us what you want to build, improve, or automate. You get a reply within two business days and a written plan with scope and cost before anything is invoiced.',
  alternates: canonical('/contact')
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        meta={company.hours}
        title="Have an Idea? Let's Build It Together."
        description="Tell us what you want to create, improve, or automate. We'll come back with the path we would take, what it involves, and what it would cost."
      />
      <ContactSection showHeading={false} />
      <EngagementSection />
      <FaqSection />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' }
          ]),
          faqJsonLd()
        ]}
      />
    </>
  )
}
