import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import WorkSection from '@/components/sections/WorkSection'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbJsonLd, canonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Our Work & Concept Projects',
  description:
    'Concept projects that show how our digital agency approaches product, structure, and craft — labelled honestly as in-house work rather than client engagements.',
  alternates: canonical('/work')
}

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        meta="Concept Projects"
        title="Concept Work, Labelled Honestly."
        description="We are a new agency and we are not going to invent a client list. Everything below is a concept project built in-house to show how we think about product, structure, and craft."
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
