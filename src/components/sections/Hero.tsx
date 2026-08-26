import { ArrowUpRight } from 'lucide-react'
import { getLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import AbstractTile from '@/components/visuals/AbstractTile'
import { getContent } from '@/i18n/content'

export default async function Hero() {
  const locale = await getLocale()
  const t = getContent(locale)
  const h = t.ui.hero

  return (
    <section className="pt-2 pb-6" aria-labelledby="hero-title">
      <Container size="wide">
        <div className="relative overflow-hidden rounded-[28px] bg-night text-white">
          {/* Ambient backdrop — kept low contrast so type stays the subject. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_75%_-10%,rgba(255,255,255,0.14),transparent_60%),radial-gradient(60%_50%_at_10%_110%,rgba(3,179,177,0.16),transparent_65%)]"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
            preserveAspectRatio="none"
            viewBox="0 0 1200 700"
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <path
                key={i}
                d={`M${-200 + i * 110} 700 C ${200 + i * 70} ${420 - i * 18}, ${560 + i * 40} ${300 - i * 12}, 1400 ${80 + i * 26}`}
                fill="none"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="0.75"
              />
            ))}
          </svg>

          <div className="relative flex min-h-[600px] flex-col justify-between gap-14 p-6 sm:p-9 lg:min-h-[720px] lg:p-12">
            {/* Top rail */}
            <div className="flex items-start justify-between gap-6">
              <div className="flex items-start gap-4">
                <AbstractTile variant="mesh" className="hidden h-20 w-28 rounded-lg sm:block" />
                <div className="hidden sm:block">
                  <MonoLabel tone="invert">{h.agencyLabel}</MonoLabel>
                  <div className="mono-label mono-label-invert mt-2">{t.company.responseTime}</div>
                </div>
              </div>
              <MonoLabel tone="invert" className="text-right">
                {h.threeMinds}
              </MonoLabel>
            </div>

            {/* Headline */}
            <div>
              {/* The measure lives on the heading itself — `ch` resolves against
                  the element's own font-size, not the wrapper's. */}
              <h1
                id="hero-title"
                className="display max-w-[15ch] text-[2.25rem] leading-[1] sm:text-[3.25rem] lg:text-[4.25rem]"
              >
                {h.title}
              </h1>
            </div>

            {/* Bottom rail */}
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="max-w-[42ch]">
                <MonoLabel tone="invert">{t.company.tagline}</MonoLabel>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/60">{h.paragraph}</p>
                <div className="mono-label mono-label-invert mt-6">{h.servicesLine}</div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-[520px]">
                <AbstractTile variant="orbit" className="aspect-square rounded-xl" />
                <AbstractTile variant="stack" className="aspect-square rounded-xl" />
                <AbstractTile variant="signal" className="aspect-square rounded-xl" />
                <Link
                  href="/contact"
                  className="group flex aspect-square flex-col justify-between rounded-xl bg-accent p-4 text-ink transition-colors hover:bg-white"
                >
                  <ArrowUpRight
                    size={22}
                    aria-hidden="true"
                    className="self-end transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="font-mono text-[0.625rem] font-medium uppercase leading-tight tracking-[0.14em]">
                    {h.collaborate}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
