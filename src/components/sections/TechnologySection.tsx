import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import { technologyGroups } from '@/config/site'

export default function TechnologySection() {
  return (
    <section id="technology" className="py-24 sm:py-32" aria-labelledby="technology-title">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>Technology</MonoLabel>
          <MonoLabel className="text-right">Stack</MonoLabel>
        </div>

        <div className="mt-10">
          <SectionHeading
            title={<span id="technology-title">The Tools We Reach For.</span>}
            description="Chosen for longevity and maintainability, not novelty. Everything here is defined in one configuration file so it stays current."
          />
        </div>

        <div className="mt-16 grid gap-px border-t border-line bg-line lg:grid-cols-4">
          {technologyGroups.map((group) => (
            <div key={group.name} className="bg-paper py-8 lg:px-6 lg:first:pl-0">
              <h3 className="mono-label text-ink">{group.name}</h3>
              <ul className="mt-5 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="text-[1.0625rem] tracking-[-0.03em] text-ink-soft">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
