import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import ServicesSection from '@/components/sections/ServicesSection'
import ProcessSection from '@/components/sections/ProcessSection'
import EngagementSection from '@/components/sections/EngagementSection'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Web design and development, applications, AI and automation, SaaS product development, product design, and integrations.'
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        meta="06 Disciplines"
        title="Everything Needed to Take a Product From Idea to Live."
        description="Six disciplines that work as one team. Most engagements combine several of them — you do not have to know which ones before we talk."
      />
      <ServicesSection />
      <ProcessSection />
      <EngagementSection />
      <ContactSection />
    </>
  )
}
