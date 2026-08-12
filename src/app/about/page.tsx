import type { Metadata } from 'next'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import AbstractTile, { type TileVariant } from '@/components/visuals/AbstractTile'
import WhySection from '@/components/sections/WhySection'
import ProcessSection from '@/components/sections/ProcessSection'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { company, partners } from '@/config/site'
import { breadcrumbJsonLd, canonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'About Our Digital Agency',
  description:
    'ParallelMinds is a digital product agency founded by three partners covering strategy, design, and engineering. Based in Ferizaj, Kosovo, working remotely across Europe.',
  alternates: canonical('/about')
}

const partnerVariants: TileVariant[] = ['orbit', 'aperture', 'grid']

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        meta={company.tagline}
        title="Built by Three Minds That Believe Better Products Come From Better Collaboration."
        description="ParallelMinds combines technical experience, creative thinking, and business understanding to build digital products with purpose."
      />

      <section className="py-20 sm:py-28" aria-labelledby="founders-title">
        <Container>
          <div className="flex items-start justify-between gap-6">
            <MonoLabel>The Partners</MonoLabel>
            <MonoLabel className="text-right">03 Founders</MonoLabel>
          </div>

          <h2 id="founders-title" className="display mt-10 max-w-[18ch] text-[1.75rem] sm:text-[2.5rem]">
            Three Partners, Three Ways of Seeing the Same Problem.
          </h2>

          <p className="mt-6 max-w-[58ch] text-[0.9375rem] leading-relaxed text-ink-soft">
            ParallelMinds was founded by three partners who each own a discipline end to end. Nothing is handed
            to a junior after the pitch, and no decision gets made without someone in the room who has to live
            with the consequences of it.
          </p>

          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner, i) => (
              <li key={partner.discipline}>
                <AbstractTile
                  variant={partnerVariants[i % partnerVariants.length]}
                  className="aspect-[4/5] w-full rounded-2xl"
                />
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="display text-[1.375rem]">{partner.discipline}</h3>
                  <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="mono-label mt-2">{partner.focus}</p>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-soft">{partner.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <WhySection />
      <ProcessSection />
      <ContactSection />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' }
        ])}
      />
    </>
  )
}
