import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import WorkSection from '@/components/sections/WorkSection'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Concept projects that show how ParallelMinds approaches product, structure, and craft. Not client engagements.'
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
    </>
  )
}
