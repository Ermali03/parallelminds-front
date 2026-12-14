import { Check } from 'lucide-react'
import { getLocale } from 'next-intl/server'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/motion/Reveal'
import ContactForm from '@/components/sections/ContactForm'
import { company } from '@/config/site'
import { getContent } from '@/i18n/content'

/**
 * `showHeading={false}` is for pages that already lead with this headline in
 * their own page header — the /contact route, for one.
 */
export default async function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  const locale = await getLocale()
  const t = getContent(locale)
  const c = t.ui.contact

  return (
    <section
      id="contact"
      className="border-t border-line py-24 sm:py-32"
      aria-labelledby={showHeading ? 'contact-title' : undefined}
      aria-label={showHeading ? undefined : c.projectInquiry}
    >
      <Container>
        <Reveal className="flex items-start justify-between gap-6">
          <MonoLabel>{showHeading ? c.contact : c.projectInquiry}</MonoLabel>
          <MonoLabel className="text-right">{t.company.hours}</MonoLabel>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            {showHeading ? (
              <SectionHeading
                title={<span id="contact-title">{c.title}</span>}
                description={c.description}
              />
            ) : null}

            <dl className={`space-y-6 ${showHeading ? 'mt-10' : ''}`}>
              <div>
                <dt className="mono-label">{c.emailLabel}</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${company.email}`}
                    className="text-[1.0625rem] tracking-[-0.03em] underline-offset-4 hover:text-accent-ink hover:underline"
                  >
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="mono-label">{c.locationLabel}</dt>
                <dd className="mt-2 text-[1.0625rem] tracking-[-0.03em] text-ink-soft">{t.company.location}</dd>
              </div>
              <div>
                <dt className="mono-label">{c.responseLabel}</dt>
                <dd className="mt-2 text-[1.0625rem] tracking-[-0.03em] text-ink-soft">{t.company.responseTime}</dd>
              </div>
            </dl>

            <div className="mt-12 border-t border-line pt-8">
              <h3 className="mono-label">{c.whatYouGet}</h3>
              <ul className="mt-6 space-y-5">
                {t.commitments.map((commitment) => (
                  <li key={commitment.title} className="flex gap-3">
                    <Check size={16} aria-hidden="true" className="mt-1 shrink-0 text-accent-ink" />
                    <div>
                      <p className="text-[0.9375rem] font-medium tracking-[-0.02em]">{commitment.title}</p>
                      <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-soft">{commitment.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <ContactForm dict={t.ui.contactForm} email={company.email} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
