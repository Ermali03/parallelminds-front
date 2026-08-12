import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check } from 'lucide-react'
import { processStages, services } from '@/config/site'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import MonoLabel from '@/components/ui/MonoLabel'
import PageHeader from '@/components/layout/PageHeader'
import AbstractTile, { type TileVariant } from '@/components/visuals/AbstractTile'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbJsonLd, canonical, serviceJsonLd } from '@/lib/seo'

type Params = { slug: string }

const variants: TileVariant[] = ['orbit', 'grid', 'signal', 'stack', 'aperture', 'mesh']

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) return { title: 'Service not found' }

  return {
    title: service.title,
    description: service.description,
    alternates: canonical(`/services/${service.slug}`)
  }
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const index = services.findIndex((s) => s.slug === slug)
  if (index === -1) notFound()

  const service = services[index]
  const others = services.filter((s) => s.slug !== slug)

  return (
    <>
      <PageHeader
        eyebrow="Service"
        meta={String(index + 1).padStart(3, '0')}
        title={service.title}
        description={service.description}
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20">
            <div>
              <MonoLabel>What we deliver</MonoLabel>
              <ul className="mt-8 border-t border-line">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-4 border-b border-line py-5">
                    <Check size={16} aria-hidden="true" className="shrink-0 text-accent-ink" />
                    <span className="text-[1.125rem] tracking-[-0.03em]">{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-16">
                <MonoLabel>How the engagement runs</MonoLabel>
                <ol className="mt-8 grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
                  {processStages.map((stage, i) => (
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
                <MonoLabel>Scope note</MonoLabel>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-soft">
                  Deliverables here describe how we typically work. Exact scope, timeline, and pricing are agreed
                  per engagement.
                </p>
              </div>

              <Button href="/contact" variant="primary" className="mt-8 w-full">
                Start a project
              </Button>
            </aside>
          </div>

          <div className="mt-24">
            <MonoLabel>Other services</MonoLabel>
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
          serviceJsonLd(service),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path: `/services/${service.slug}` }
          ])
        ]}
      />
    </>
  )
}
