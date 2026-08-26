import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { services } from '@/config/site'
import { getContent } from '@/i18n/content'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import MonoLabel from '@/components/ui/MonoLabel'
import PageHeader from '@/components/layout/PageHeader'
import AbstractTile, { type TileVariant } from '@/components/visuals/AbstractTile'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbJsonLd, canonical, serviceJsonLd } from '@/lib/seo'

type Params = { locale: string; slug: string }

const variants: TileVariant[] = ['orbit', 'grid', 'signal', 'stack', 'aperture', 'mesh']

export function generateStaticParams() {
  // Slugs are identical across locales; locale is supplied by the parent segment.
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params
  const service = getContent(locale).services.find((s) => s.slug === slug)
  if (!service) return { title: 'Service not found' }

  return {
    title: service.title,
    description: service.description,
    alternates: canonical(`/services/${service.slug}`, locale)
  }
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const t = getContent(locale)
  const d = t.ui.serviceDetail

  const index = t.services.findIndex((s) => s.slug === slug)
  if (index === -1) notFound()

  const service = t.services[index]
  const others = t.services.filter((s) => s.slug !== slug)

  return (
    <>
      <PageHeader
        eyebrow={d.eyebrow}
        meta={String(index + 1).padStart(3, '0')}
        title={service.title}
        description={service.description}
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20">
            <div>
              <MonoLabel>{d.whatWeDeliver}</MonoLabel>
              <ul className="mt-8 border-t border-line">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-4 border-b border-line py-5">
                    <Check size={16} aria-hidden="true" className="shrink-0 text-accent-ink" />
                    <span className="text-[1.125rem] tracking-[-0.03em]">{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-16">
                <MonoLabel>{d.howItRuns}</MonoLabel>
                <ol className="mt-8 grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
                  {t.processStages.map((stage, i) => (
                    <li key={stage.title} className="bg-paper py-6 lg:px-4 lg:first:pl-0">
                      <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                      <h2 className="mt-3 text-[1rem] font-medium tracking-[-0.03em]">{stage.title}</h2>
                      <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-soft">{stage.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <aside>
              <AbstractTile variant={variants[index % variants.length]} className="aspect-[4/5] w-full rounded-2xl" />

              <div className="mt-8">
                <MonoLabel>{d.scopeNote}</MonoLabel>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-soft">{d.scopeNoteBody}</p>
              </div>

              <Button href="/contact" variant="primary" className="mt-8 w-full">
                {d.startProject}
              </Button>
            </aside>
          </div>

          <div className="mt-24">
            <MonoLabel>{d.otherServices}</MonoLabel>
            <ul className="mt-8 border-t border-line">
              {others.map((other) => (
                <li key={other.slug} className="border-b border-line">
                  <Link href={`/services/${other.slug}`} className="group flex items-center justify-between gap-4 py-5">
                    <span className="display text-[1.25rem] text-ink-faint transition-colors group-hover:text-ink sm:text-[1.5rem]">
                      {other.title}
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-ink-faint transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ContactSection />
      <JsonLd
        data={[
          serviceJsonLd(service, locale),
          breadcrumbJsonLd(
            [
              { name: t.nav[0].label, path: '/' },
              { name: t.ui.pages.services.eyebrow, path: '/services' },
              { name: service.title, path: `/services/${service.slug}` }
            ],
            locale
          )
        ]}
      />
    </>
  )
}
