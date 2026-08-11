import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import ContactSection from '@/components/sections/ContactSection'
import EngagementSection from '@/components/sections/EngagementSection'
import { company } from '@/config/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: "Tell us what you want to create, improve, or automate. We'll help you identify the right path forward."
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
    </>
  )
}
