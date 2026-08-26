import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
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
import { getContent } from '@/i18n/content'
import { canonical, faqJsonLd } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = getContent(locale)
  return {
    title: {
      absolute: `${t.ui.metadata.homeTitle} | ${company.shortName}`
    },
    description: t.ui.metadata.homeDescription,
    alternates: canonical('/', locale)
  }
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = getContent(locale)

  return (
    <>
      <Hero />
      <CapabilityStrip />
      <AboutSection />
      <ServicesSection
        services={t.services}
        label={t.ui.services.label}
        intro={t.ui.services.intro}
        srHeading={t.ui.services.srHeading}
      />
      <WorkSection />
      <WhySection />
      <ProcessSection />
      <AiAutomationSection />
      <TechnologySection />
      <EngagementSection />
      <FaqSection />
      <ContactSection />
      <JsonLd data={faqJsonLd(t.faqs)} />
    </>
  )
}
