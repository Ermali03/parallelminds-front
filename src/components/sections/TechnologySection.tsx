import { getLocale } from 'next-intl/server'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/motion/Reveal'
import { getContent } from '@/i18n/content'

export default async function TechnologySection() {
  const locale = await getLocale()
  const t = getContent(locale)
  const tech = t.ui.technology

  return (
    <section id="technology" className="py-24 sm:py-32" aria-labelledby="technology-title">
      <Container>
        <Reveal className="flex items-start justify-between gap-6">
          <MonoLabel>{tech.label}</MonoLabel>
          <MonoLabel className="text-right">{tech.stack}</MonoLabel>
        </Reveal>

        <Reveal className="mt-10">
          <SectionHeading title={<span id="technology-title">{tech.title}</span>} description={tech.description} />
        </Reveal>

        <div className="mt-16 grid gap-px border-t border-line bg-line lg:grid-cols-4">
          {t.technologyGroups.map((group, i) => (
            <div key={group.name} className="bg-paper py-8 lg:px-6 lg:first:pl-0">
              <Reveal delay={(i % 4) * 0.08}>
                <h3 className="mono-label text-ink">{group.name}</h3>
                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-[1.0625rem] tracking-[-0.03em] text-ink-soft">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
