import { getLocale } from 'next-intl/server'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import DrawLine from '@/components/motion/DrawLine'
import Reveal from '@/components/motion/Reveal'
import { getContent } from '@/i18n/content'

export default async function ProcessSection() {
  const locale = await getLocale()
  const t = getContent(locale)
  const p = t.ui.process

  return (
    <section id="process" className="border-t border-line py-24 sm:py-32" aria-labelledby="process-title">
      <Container>
        <Reveal className="flex items-start justify-between gap-6">
          <MonoLabel>{p.label}</MonoLabel>
          <MonoLabel className="text-right">{p.fiveStages}</MonoLabel>
        </Reveal>

        <Reveal className="mt-10">
          <SectionHeading title={<span id="process-title">{p.title}</span>} description={p.description} />
        </Reveal>

        {/* Each stage's rule draws in as it arrives, so the list reads as a sequence. */}
        <ol className="mt-16 border-b border-line">
          {t.processStages.map((stage, i) => (
            <li key={stage.title} className="group relative">
              <DrawLine />
              <Reveal
                delay={0.1}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-6 gap-y-2 py-7 sm:grid-cols-[5rem_minmax(0,16rem)_minmax(0,1fr)]"
              >
                <span className="mono-label transition-colors duration-300 group-hover:text-accent-ink">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="display text-[1.5rem] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 sm:text-[1.875rem]">
                  {stage.title}
                </h3>
                <p className="col-start-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-soft sm:col-start-3">
                  {stage.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
