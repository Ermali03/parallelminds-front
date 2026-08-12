import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { workProjects } from '@/config/site'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import MonoLabel from '@/components/ui/MonoLabel'
import Tag from '@/components/ui/Tag'
import PageHeader from '@/components/layout/PageHeader'
import AbstractTile, { type TileVariant } from '@/components/visuals/AbstractTile'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbJsonLd, canonical } from '@/lib/seo'

type Params = { slug: string }

const variants: TileVariant[] = ['grid', 'signal', 'stack', 'aperture']

export function generateStaticParams(): Params[] {
  return workProjects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const project = workProjects.find((p) => p.slug === slug)
  if (!project) return { title: 'Project not found' }

  return {
    title: `${project.title} — ${project.label}`,
    description: project.description,
    alternates: canonical(`/work/${project.slug}`)
  }
}

export default async function WorkDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const index = workProjects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()

  const project = workProjects[index]
  const next = workProjects[(index + 1) % workProjects.length]

  return (
    <>
      <PageHeader
        eyebrow={project.label}
        meta={project.industry}
        title={project.title}
        description={project.description}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <figure className="overflow-hidden rounded-2xl">
            <AbstractTile variant={variants[index % variants.length]} className="aspect-[16/9] w-full" />
          </figure>

          <div className="mt-16 grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20">
            <div>
              <MonoLabel>Overview</MonoLabel>
              <div className="mt-6 max-w-[58ch] space-y-5 text-[1.125rem] leading-relaxed tracking-[-0.02em]">
                {(project.overview ?? [project.description]).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {project.concept ? (
                <div className="mt-10 rounded-2xl border border-line bg-card p-6">
                  <MonoLabel tone="accent">Why there are no metrics here</MonoLabel>
                  <p className="mt-3 max-w-[58ch] text-[0.9375rem] leading-relaxed text-ink-soft">
                    This is a concept project built in-house, so there are no client results to report — and we
                    are not going to invent any. It is here to show how we approach product thinking, structure,
                    and craft. Real engagement outcomes will be published only once a client agrees to share
                    them.
                  </p>
                </div>
              ) : (
                <div className="mt-10 rounded-2xl border border-line bg-card p-6">
                  <MonoLabel tone="accent">About the numbers</MonoLabel>
                  <p className="mt-3 max-w-[58ch] text-[0.9375rem] leading-relaxed text-ink-soft">
                    This is delivered client work. We publish performance and business results only when the
                    client agrees to share them, so what you see here is the scope and the build — not invented
                    statistics.
                  </p>
                </div>
              )}

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <AbstractTile
                  variant={variants[(index + 1) % variants.length]}
                  className="aspect-[4/3] rounded-xl"
                />
                <AbstractTile
                  variant={variants[(index + 2) % variants.length]}
                  className="aspect-[4/3] rounded-xl"
                />
              </div>
            </div>

            <aside className="lg:border-l lg:border-line lg:pl-10">
              <dl className="space-y-8">
                <div>
                  <dt className="mono-label">Industry</dt>
                  <dd className="mt-2 text-[1.0625rem] tracking-[-0.03em]">{project.industry}</dd>
                </div>
                {project.year ? (
                  <div>
                    <dt className="mono-label">Year</dt>
                    <dd className="mt-2 text-[1.0625rem] tracking-[-0.03em]">{project.year}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="mono-label">Services</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.services.map((service) => (
                      <Tag key={service}>{service}</Tag>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="mono-label">Technology</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </dd>
                </div>
              </dl>

              {project.url ? (
                <Button href={project.url} variant="secondary" className="mt-10 w-full">
                  Visit the live site
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Button>
              ) : null}

              <Button href="/contact" variant="primary" className={project.url ? 'mt-3 w-full' : 'mt-10 w-full'}>
                Start a similar project
              </Button>
            </aside>
          </div>

          <Link
            href={`/work/${next.slug}`}
            className="group mt-24 flex items-center justify-between gap-6 border-t border-line pt-8"
          >
            <div>
              <span className="mono-label">Next project</span>
              <span className="display mt-2 block text-[1.5rem] sm:text-[2rem]">{next.title}</span>
            </div>
            <ArrowUpRight
              size={22}
              aria-hidden="true"
              className="shrink-0 text-ink-faint transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
            />
          </Link>
        </Container>
      </section>

      <ContactSection />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: project.title, path: `/work/${project.slug}` }
        ])}
      />
    </>
  )
}
