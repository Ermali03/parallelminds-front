import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import ContactForm from '@/components/sections/ContactForm'
import { company } from '@/config/site'

/**
 * `showHeading={false}` is for pages that already lead with this headline in
 * their own page header — the /contact route, for one.
 */
export default function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section
      id="contact"
      className="border-t border-line py-24 sm:py-32"
      aria-labelledby={showHeading ? 'contact-title' : undefined}
      aria-label={showHeading ? undefined : 'Project inquiry'}
    >
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>{showHeading ? 'Contact' : 'Project Inquiry'}</MonoLabel>
          <MonoLabel className="text-right">{company.hours}</MonoLabel>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-20">
          <div>
            {showHeading ? (
              <SectionHeading
                title={<span id="contact-title">Have an Idea? Let&rsquo;s Build It Together.</span>}
                description="Tell us what you want to create, improve, or automate. We'll help you identify the right path forward."
              />
            ) : null}

            <dl className={`space-y-6 ${showHeading ? 'mt-10' : ''}`}>
              <div>
                <dt className="mono-label">Email</dt>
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
                <dt className="mono-label">Location</dt>
                <dd className="mt-2 text-[1.0625rem] tracking-[-0.03em] text-ink-soft">{company.location}</dd>
              </div>
            </dl>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  )
}
