import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import { processStages } from '@/config/site'

export default function ProcessSection() {
  return (
    <section id="process" className="border-t border-line py-24 sm:py-32" aria-labelledby="process-title">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>How We Work</MonoLabel>
          <MonoLabel className="text-right">Five Stages</MonoLabel>
        </div>

        <div className="mt-10">
          <SectionHeading
            title="Five Stages, No Surprises."
            description="Every engagement runs through the same sequence, so you always know what is happening now and what comes next."
          />
        </div>

        <ol className="mt-16">
          {processStages.map((stage, i) => (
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
