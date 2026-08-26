import { Check } from 'lucide-react'
import { getLocale } from 'next-intl/server'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import { getContent } from '@/i18n/content'

export default async function EngagementSection() {
  const locale = await getLocale()
  const t = getContent(locale)
  const e = t.ui.engagement

  return (
    <section id="engagement" className="border-t border-line py-24 sm:py-32" aria-labelledby="engagement-title">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>{e.label}</MonoLabel>
          <MonoLabel className="text-right">{e.models}</MonoLabel>
        </div>

        <div className="mt-14 flex flex-col items-center">
          <SectionHeading
            align="center"
            title={<span id="engagement-title">{e.title}</span>}
            description={e.description}
          />
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {t.engagementModels.map((model) => {
            const featured = Boolean(model.featured)
            return (
              <article
                key={model.slug}
                className={`flex flex-col rounded-2xl border p-7 ${
                  featured ? 'border-night bg-night text-white' : 'border-line bg-card'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <MonoLabel tone={featured ? 'invert' : 'default'}>
                    {featured ? e.mostCommon : e.model}
                  </MonoLabel>
                  <MonoLabel tone={featured ? 'invert' : 'default'}>{model.slug}</MonoLabel>
                </div>

                <h3 className={`display mt-8 text-[1.75rem] ${featured ? 'text-white' : 'text-ink'}`}>
                  {model.name}
                </h3>
                <p className={`mt-3 text-[0.9375rem] leading-relaxed ${featured ? 'text-white/60' : 'text-ink-soft'}`}>
                  {model.summary}
                </p>
                <p className={`mono-label mt-4 ${featured ? 'mono-label-invert' : ''}`}>{model.bestFor}</p>

                <hr className={`my-7 border-0 border-t ${featured ? 'border-night-line' : 'border-line'}`} />

                <ul className="flex-1 space-y-3">
                  {model.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        size={15}
                        aria-hidden="true"
                        className={`mt-0.5 shrink-0 ${featured ? 'text-accent' : 'text-accent-ink'}`}
                      />
                      <span
                        className={`text-[0.875rem] leading-relaxed ${featured ? 'text-white/75' : 'text-ink-soft'}`}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  href={model.cta.href}
                  variant={featured ? 'invert' : 'secondary'}
                  className="mt-8 w-full"
                >
                  {model.cta.label}
                </Button>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
