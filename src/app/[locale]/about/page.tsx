import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import AbstractTile, { type TileVariant } from '@/components/visuals/AbstractTile'
import WhySection from '@/components/sections/WhySection'
import ProcessSection from '@/components/sections/ProcessSection'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { getContent } from '@/i18n/content'
import { breadcrumbJsonLd, canonical } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const p = getContent(locale).ui.pages.about
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: canonical('/about', locale)
  }
}

const partnerVariants: TileVariant[] = ['orbit', 'aperture', 'grid']

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = getContent(locale)
  const p = t.ui.pages.about

  return (
    <>
      <PageHeader eyebrow={p.eyebrow} meta={p.meta} title={p.title} description={p.description} />

      <section className="py-20 sm:py-28" aria-labelledby="founders-title">
        <Container>
          <div className="flex items-start justify-between gap-6">
            <MonoLabel>{p.partnersLabel}</MonoLabel>
            <MonoLabel className="text-right">{p.foundersCount}</MonoLabel>
          </div>

          <h2 id="founders-title" className="display mt-10 max-w-[18ch] text-[1.75rem] sm:text-[2.5rem]">
            {p.foundersTitle}
          </h2>

          <p className="mt-6 max-w-[58ch] text-[0.9375rem] leading-relaxed text-ink-soft">{p.foundersParagraph}</p>

          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {t.partners.map((partner, i) => (
              <li key={partner.discipline}>
                <AbstractTile
                  variant={partnerVariants[i % partnerVariants.length]}
                  className="aspect-[4/5] w-full rounded-2xl"
                />
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="display text-[1.375rem]">{partner.discipline}</h3>
                  <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="mono-label mt-2">{partner.focus}</p>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-soft">{partner.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <WhySection />
      <ProcessSection />
      <ContactSection />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: t.nav[0].label, path: '/' },
            { name: p.eyebrow, path: '/about' }
          ],
          locale
        )}
      />
    </>
  )
}
