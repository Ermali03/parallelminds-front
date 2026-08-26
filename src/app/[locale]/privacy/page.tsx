import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import Container from '@/components/ui/Container'
import PageHeader from '@/components/layout/PageHeader'
import MonoLabel from '@/components/ui/MonoLabel'
import { company } from '@/config/site'
import { getContent } from '@/i18n/content'
import { canonical } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const p = getContent(locale).ui.pages.privacy
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: canonical('/privacy', locale),
    robots: { index: false, follow: true }
  }
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const p = getContent(locale).ui.pages.privacy

  return (
    <>
      <PageHeader eyebrow={p.eyebrow} meta={p.meta} title={p.title} description={p.description} />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-[68ch] space-y-10">
            {p.sections.map((section, i) => (
              <div key={section.heading} className="border-t border-line pt-7">
                <MonoLabel>{String(i + 1).padStart(2, '0')}</MonoLabel>
                <h2 className="display mt-3 text-[1.5rem]">{section.heading}</h2>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {section.body.replace('{email}', company.email).replace('{companyName}', company.name)}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
