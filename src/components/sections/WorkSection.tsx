import { ArrowUpRight } from 'lucide-react'
import { getLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import Tag from '@/components/ui/Tag'
import Parallax from '@/components/motion/Parallax'
import Reveal from '@/components/motion/Reveal'
import AbstractTile, { type TileVariant } from '@/components/visuals/AbstractTile'
import { BrowserFrame } from '@/components/visuals/DeviceFrames'
import { projectScreenshots } from '@/config/site'
import { getContent } from '@/i18n/content'

const variants: TileVariant[] = ['grid', 'signal', 'stack', 'aperture']

export default async function WorkSection() {
  const locale = await getLocale()
  const t = getContent(locale)
  const w = t.ui.work

  return (
    <section id="work" className="bg-night py-24 text-white sm:py-32" aria-labelledby="work-title">
      <Container>
        <Reveal className="flex items-start justify-between gap-6">
          <MonoLabel tone="invert">{w.label}</MonoLabel>
          <MonoLabel tone="invert" className="text-right">
            {w.clientConcepts}
          </MonoLabel>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <Reveal>
            <h2 id="work-title" className="display max-w-[16ch] text-[2rem] sm:text-[2.75rem] lg:text-[3.5rem]">
              {w.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[36ch]">
            <p className="text-[0.9375rem] leading-relaxed text-white/55">{w.paragraph}</p>
            <Link
              href="/work"
              className="group mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-medium tracking-tight text-white"
            >
              <span className="border-b border-white/40 pb-0.5 transition-colors group-hover:border-white">
                {w.seeMore}
              </span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>
        </div>

        {/* Staggered two-column grid: the second column drops to break the baseline. */}
        <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {t.workProjects.map((project, i) => {
            const screenshots = projectScreenshots[project.slug]

            return (
              <Reveal
                as="article"
                key={project.slug}
                delay={(i % 2) * 0.12}
                className={i % 2 === 1 ? 'md:mt-24' : ''}
              >
                <Link href={`/work/${project.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    {screenshots && project.url ? (
                      <div className="surface-stage h-full w-full">
                        <Parallax distance={14} className="absolute inset-x-[7%] top-[17%]">
                          <BrowserFrame
                            src={screenshots.home}
                            alt=""
                            url={project.url}
                            sizes="(min-width: 1240px) 520px, (min-width: 768px) 42vw, 86vw"
                            className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.015]"
                          />
                        </Parallax>
                      </div>
                    ) : (
                      <AbstractTile
                        variant={variants[i % variants.length]}
                        className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    )}
                    <span className="mono-label mono-label-invert absolute left-4 top-4">{project.label}</span>
                    <span className="mono-label mono-label-invert absolute right-4 top-4">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4">
                    <h3 className="display text-[1.375rem] sm:text-[1.625rem]">{project.title}</h3>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-white/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </div>
                  <p className="mt-2 max-w-[46ch] text-[0.875rem] leading-relaxed text-white/55">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Tag tone="invert">{project.industry}</Tag>
                    {project.services.slice(0, 2).map((service) => (
                      <Tag key={service} tone="invert">
                        {service}
                      </Tag>
                    ))}
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
