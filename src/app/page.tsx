import type { Metadata } from 'next'
import AboutSection from '@/components/sections/AboutSection'
import AiAutomationSection from '@/components/sections/AiAutomationSection'
import CapabilityStrip from '@/components/sections/CapabilityStrip'
import ContactSection from '@/components/sections/ContactSection'
import EngagementSection from '@/components/sections/EngagementSection'
import FaqSection from '@/components/sections/FaqSection'
import Hero from '@/components/sections/Hero'
import ProcessSection from '@/components/sections/ProcessSection'
import ServicesSection from '@/components/sections/ServicesSection'
import TechnologySection from '@/components/sections/TechnologySection'
import WorkSection from '@/components/sections/WorkSection'
import WhySection from '@/components/sections/WhySection'
import JsonLd from '@/components/seo/JsonLd'
import { company } from '@/config/site'
import { canonical, faqJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: {
    absolute: `Digital Product Agency for Web, Apps & AI Automation | ${company.shortName}`
  },
  description:
    'ParallelMinds is a digital agency building websites, web and mobile apps, SaaS products, and AI automation. Strategy, design, and engineering in one team — with a written plan and fixed scope before you commit.',
  alternates: canonical('/')
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <AboutSection />
      <ServicesSection />
      <WorkSection />
      <WhySection />
      <ProcessSection />
      <AiAutomationSection />
      <TechnologySection />
      <EngagementSection />
      <FaqSection />
      <ContactSection />
      <JsonLd data={faqJsonLd()} />
    </>
  )
}
