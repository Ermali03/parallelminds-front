import { Check } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import { engagementModels } from '@/config/site'

export default function EngagementSection() {
  return (
    <section id="engagement" className="border-t border-line py-24 sm:py-32" aria-labelledby="engagement-title">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>Working Together</MonoLabel>
          <MonoLabel className="text-right">Engagement Models</MonoLabel>
        </div>

        <div className="mt-14 flex flex-col items-center">
          <SectionHeading
            align="center"
            title={
              <span id="engagement-title">Work Scaled to Your Needs, Ready When You Are.</span>
            }
            description="Three ways to work with us. Pricing is quoted per engagement once scope is clear — we would rather give you a real number than a placeholder one."
          />
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {engagementModels.map((model) => {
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
                    {featured ? 'Most Common' : 'Model'}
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
