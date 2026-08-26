import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import PageHeader from '@/components/layout/PageHeader'
import ContactSection from '@/components/sections/ContactSection'
import EngagementSection from '@/components/sections/EngagementSection'
import FaqSection from '@/components/sections/FaqSection'
import JsonLd from '@/components/seo/JsonLd'
import { getContent } from '@/i18n/content'
import { breadcrumbJsonLd, canonical, faqJsonLd } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const p = getContent(locale).ui.pages.contact
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: canonical('/contact', locale)
  }
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = getContent(locale)
  const p = t.ui.pages.contact

  return (
    <>
      <PageHeader eyebrow={p.eyebrow} meta={p.meta} title={p.title} description={p.description} />
      <ContactSection showHeading={false} />
      <EngagementSection />
      <FaqSection />
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { name: t.nav[0].label, path: '/' },
              { name: p.eyebrow, path: '/contact' }
            ],
            locale
          ),
          faqJsonLd(t.faqs)
        ]}
      />
    </>
  )
}
