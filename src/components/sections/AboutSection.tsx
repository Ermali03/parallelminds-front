import { ArrowUpRight } from 'lucide-react'
import { getLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import AbstractTile from '@/components/visuals/AbstractTile'
import { getContent } from '@/i18n/content'

export default async function AboutSection() {
  const locale = await getLocale()
  const a = getContent(locale).ui.homeAbout

  return (
    <section id="about" className="py-24 sm:py-32" aria-labelledby="about-title">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>{a.label}</MonoLabel>
          <MonoLabel className="text-right">{a.who}</MonoLabel>
        </div>

        <h2
          id="about-title"
          className="display mx-auto mt-14 max-w-[24ch] text-center text-[1.75rem] sm:text-[2.5rem] lg:text-[3.25rem]"
        >
          {a.title}
        </h2>

        <figure className="relative mt-16 overflow-hidden rounded-2xl">
          <AbstractTile variant="field" className="aspect-[16/7] w-full" />
          <figcaption className="pointer-events-none absolute inset-0 flex items-start justify-between p-5">
            <span className="mono-label mono-label-invert">{a.figCaption}</span>
            <span className="mono-label mono-label-invert">{a.fig}</span>
          </figcaption>
        </figure>

        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
          <div>
            <p className="text-[0.9375rem] leading-relaxed text-ink-soft">{a.paragraph}</p>
            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-[0.8125rem] font-medium tracking-tight text-ink"
            >
              <span className="border-b border-ink pb-0.5">{a.seeMore}</span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
