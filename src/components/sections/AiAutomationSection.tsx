import { getLocale } from 'next-intl/server'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/motion/Reveal'
import AbstractTile from '@/components/visuals/AbstractTile'
import { getContent } from '@/i18n/content'

export default async function AiAutomationSection() {
  const locale = await getLocale()
  const t = getContent(locale)
  const a = t.ui.automation

  return (
    <section className="pb-6" aria-labelledby="automation-title">
      <Container size="wide">
        <div className="relative overflow-hidden rounded-[28px] bg-night px-6 py-20 text-white sm:px-10 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(3,179,177,0.18),transparent_60%)]"
          />

          <div className="relative">
            <Reveal className="flex items-start justify-between gap-6">
              <MonoLabel tone="invert">{a.label}</MonoLabel>
              <MonoLabel tone="invert" className="text-right">
                {a.automation}
              </MonoLabel>
            </Reveal>

            <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end">
              <Reveal>
                <SectionHeading
                  tone="invert"
                  title={
                    <span id="automation-title">
                      {a.titleLead} <span className="text-white/40">{a.titleTrail}</span>
                    </span>
                  }
                  description={a.description}
                />
              </Reveal>
              <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
                <Button href="/services/ai-automation" variant="invert">
                  {a.exploreBtn}
                </Button>
                <Button href="/contact" variant="ghost">
                  {a.startBtn}
                </Button>
              </Reveal>
            </div>

            <ul className="mt-16 grid gap-px bg-night-line sm:grid-cols-2 lg:grid-cols-4">
              {t.automationAreas.map((area, i) => (
                <li key={area.title} className="bg-night p-6 transition-colors duration-300 hover:bg-night-soft">
                  <Reveal delay={(i % 4) * 0.06}>
                    <h3 className="text-[1rem] font-medium tracking-[-0.03em]">{area.title}</h3>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-white/50">{area.description}</p>
                  </Reveal>
                </li>
              ))}
              <li className="bg-night p-0">
                <AbstractTile variant="signal" className="h-full min-h-[8rem] w-full" />
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
