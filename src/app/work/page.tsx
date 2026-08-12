import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import WorkSection from '@/components/sections/WorkSection'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbJsonLd, canonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Our Work — Client Projects & Concepts',
  description:
    'Client websites and internal platforms we have delivered, alongside concept projects built in-house — each one labelled for exactly what it is.',
  alternates: canonical('/work')
}

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        meta="Client Projects & Concepts"
        title="Work, Labelled Honestly."
        description="Client projects we have designed, built, and shipped, shown next to concept projects built in-house. Each one is labelled for what it is — we are not going to inflate a client list."
      />
      <WorkSection />
      <ContactSection />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' }
        ])}
      />
    </>
  )
}
