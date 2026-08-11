import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import AbstractTile, { type TileVariant } from '@/components/visuals/AbstractTile'
import WhySection from '@/components/sections/WhySection'
import ProcessSection from '@/components/sections/ProcessSection'
import ContactSection from '@/components/sections/ContactSection'
import { company, founders } from '@/config/site'

export const metadata: Metadata = {
  title: 'About',
  description:
    'ParallelMinds combines technical experience, creative thinking, and business understanding to build digital products with purpose.'
}

const founderVariants: TileVariant[] = ['orbit', 'aperture', 'grid']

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

          <p className="mono-label mt-6 max-w-[46ch] normal-case">
            Founder details are placeholders — replace them in{' '}
            <code className="font-mono">src/config/site.ts</code> before launch.
          </p>

          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {founders.map((founder, i) => (
              <li key={i}>
                <AbstractTile
                  variant={founderVariants[i % founderVariants.length]}
                  className="aspect-[4/5] w-full rounded-2xl"
                />
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="display text-[1.375rem]">{founder.name}</h3>
                  <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="mono-label mt-2">{founder.role}</p>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-soft">{founder.bio}</p>
                <ul className="mt-4 flex flex-wrap gap-4">
                  {founder.socials.map((social) => (
                    <li key={social.label}>
                      <Link
                        href={social.href}
                        className="text-[0.8125rem] tracking-tight text-ink underline-offset-4 hover:text-accent-ink hover:underline"
                      >
                        {social.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <WhySection />
      <ProcessSection />
      <ContactSection />
    </>
  )
}
