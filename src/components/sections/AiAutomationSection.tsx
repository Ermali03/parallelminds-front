import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import AbstractTile from '@/components/visuals/AbstractTile'
import { automationAreas } from '@/config/site'

export default function AiAutomationSection() {
  return (
    <section className="pb-6" aria-labelledby="automation-title">
      <Container size="wide">
        <div className="relative overflow-hidden rounded-[28px] bg-night px-6 py-20 text-white sm:px-10 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(3,179,177,0.18),transparent_60%)]"
          />

          <div className="relative">
            <div className="flex items-start justify-between gap-6">
              <MonoLabel tone="invert">AI & Automation</MonoLabel>
              <MonoLabel tone="invert" className="text-right">
                Automation
              </MonoLabel>
            </div>

            <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end">
              <SectionHeading
                tone="invert"
                title={
                  <span id="automation-title">
                    Less Repetition. <span className="text-white/40">More Momentum.</span>
                  </span>
                }
                description="We build intelligent workflows that connect your tools, reduce manual work, and help your team operate more efficiently."
              />
              <div className="flex flex-wrap items-center gap-3">
                <Button href="/services/ai-automation" variant="invert">
                  Explore AI &amp; Automation
                </Button>
                <Button href="/contact" variant="ghost">
                  Start a Project
                </Button>
              </div>
            </div>

            <ul className="mt-16 grid gap-px bg-night-line sm:grid-cols-2 lg:grid-cols-4">
              {automationAreas.map((area) => (
                <li key={area.title} className="bg-night p-6">
                  <h3 className="text-[1rem] font-medium tracking-[-0.03em]">{area.title}</h3>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-white/50">{area.description}</p>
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
