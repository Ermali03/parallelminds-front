import { getLocale } from 'next-intl/server'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import { getContent } from '@/i18n/content'

export default async function ProcessSection() {
  const locale = await getLocale()
  const t = getContent(locale)
  const p = t.ui.process

  return (
    <section id="process" className="border-t border-line py-24 sm:py-32" aria-labelledby="process-title">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>{p.label}</MonoLabel>
          <MonoLabel className="text-right">{p.fiveStages}</MonoLabel>
        </div>

        <div className="mt-10">
          <SectionHeading title={<span id="process-title">{p.title}</span>} description={p.description} />
        </div>

        <ol className="mt-16">
          {t.processStages.map((stage, i) => (
            <li
              key={stage.title}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-6 gap-y-2 border-t border-line py-7 last:border-b sm:grid-cols-[5rem_minmax(0,16rem)_minmax(0,1fr)]"
            >
              <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display text-[1.5rem] sm:text-[1.875rem]">{stage.title}</h3>
              <p className="col-start-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-soft sm:col-start-3">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
