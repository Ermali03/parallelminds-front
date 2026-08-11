import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import AbstractTile from '@/components/visuals/AbstractTile'
import { advantages, company } from '@/config/site'

export default function WhySection() {
  return (
    <section id="why" className="py-24 sm:py-32" aria-labelledby="why-title">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>What We Stand For</MonoLabel>
          <MonoLabel className="text-right">Positioning</MonoLabel>
        </div>

        {/* Positioning statement, set in the pull-quote rhythm of the reference
            design. Deliberately our own words — no client attribution. */}
        <div className="mt-14 grid gap-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-14">
          <div>
            <AbstractTile variant="orbit" className="aspect-[3/4] w-full rounded-xl" />
            <div className="mono-label mt-3">{company.shortName} · Positioning</div>
          </div>

          <blockquote>
            <span aria-hidden="true" className="block font-mono text-[2.5rem] leading-none text-accent-ink">
              &ldquo;
            </span>
            <h2
              id="why-title"
              className="display mt-3 max-w-[24ch] text-[1.625rem] sm:text-[2.25rem] lg:text-[2.75rem]"
            >
              Different Perspectives. One Focused Outcome.
            </h2>
            <p className="mt-6 max-w-[54ch] text-[0.9375rem] leading-relaxed text-ink-soft">
              ParallelMinds was created by three partners who think differently about the same problem — across
              strategy, design, technology, and execution. That friction is the point: it is what keeps the work
              honest and the result focused.
            </p>
          </blockquote>
        </div>

        {/* Four advantages, in the numbered rhythm the reference uses for figures. */}
        <ul className="mt-20 grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((advantage, i) => (
            <li key={advantage.title} className="bg-paper pt-8 sm:pr-6">
              <div className="display text-[2.75rem] text-line-strong">{String(i + 1).padStart(2, '0')}</div>
              <h3 className="mt-4 text-[1.0625rem] font-medium tracking-[-0.03em]">{advantage.title}</h3>
              <p className="mt-2 max-w-[32ch] pb-8 text-[0.875rem] leading-relaxed text-ink-soft">
                {advantage.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
