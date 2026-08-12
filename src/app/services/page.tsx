import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import ServicesSection from '@/components/sections/ServicesSection'
import ProcessSection from '@/components/sections/ProcessSection'
import EngagementSection from '@/components/sections/EngagementSection'
import FaqSection from '@/components/sections/FaqSection'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { services } from '@/config/site'
import { breadcrumbJsonLd, canonical, faqJsonLd, serviceJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Web, App, AI & SaaS Development Services',
  description:
    'Our digital agency services: web design and development, web and mobile applications, AI and automation, SaaS product development, UI/UX design, and system integrations.',
  alternates: canonical('/services')
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        meta={`${String(services.length).padStart(2, '0')} Disciplines`}
        title="Everything Needed to Take a Product From Idea to Live."
        description="Disciplines that work as one team — from design and engineering through to the content that keeps you visible after launch. Most engagements combine several of them, and you do not have to know which ones before we talk."
      />
      <ServicesSection />
      <ProcessSection />
      <EngagementSection />
      <FaqSection />
      <ContactSection />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' }
          ]),
          ...services.map(serviceJsonLd),
          faqJsonLd()
        ]}
      />
    </>
  )
}
