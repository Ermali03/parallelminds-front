import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import PageHeader from '@/components/layout/PageHeader'
import WorkSection from '@/components/sections/WorkSection'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { getContent } from '@/i18n/content'
import { breadcrumbJsonLd, canonical } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const p = getContent(locale).ui.pages.work
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: canonical('/work', locale)
  }
}

export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = getContent(locale)
  const p = t.ui.pages.work

  return (
    <>
      <PageHeader eyebrow={p.eyebrow} meta={p.meta} title={p.title} description={p.description} />
      <WorkSection />
      <ContactSection />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: t.nav[0].label, path: '/' },
            { name: p.eyebrow, path: '/work' }
          ],
          locale
        )}
      />
    </>
  )
}
