import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import PageHeader from '@/components/layout/PageHeader'
import ServicesSection from '@/components/sections/ServicesSection'
import ProcessSection from '@/components/sections/ProcessSection'
import EngagementSection from '@/components/sections/EngagementSection'
import FaqSection from '@/components/sections/FaqSection'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { getContent } from '@/i18n/content'
import { breadcrumbJsonLd, canonical, faqJsonLd, serviceJsonLd } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const p = getContent(locale).ui.pages.services
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: canonical('/services', locale)
  }
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = getContent(locale)
  const p = t.ui.pages.services

  return (
    <>
      <PageHeader
        eyebrow={p.eyebrow}
        meta={`${String(t.services.length).padStart(2, '0')} ${p.disciplines}`}
        title={p.title}
        description={p.description}
      />
      <ServicesSection
        services={t.services}
        label={t.ui.services.label}
        intro={t.ui.services.intro}
        srHeading={t.ui.services.srHeading}
      />
      <ProcessSection />
      <EngagementSection />
      <FaqSection />
      <ContactSection />
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { name: t.nav[0].label, path: '/' },
              { name: p.eyebrow, path: '/services' }
            ],
            locale
          ),
          ...t.services.map((service) => serviceJsonLd(service, locale)),
          faqJsonLd(t.faqs)
        ]}
      />
    </>
  )
}
