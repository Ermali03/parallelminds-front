import type { Metadata } from 'next'
import Container from '@/components/ui/Container'
import PageHeader from '@/components/layout/PageHeader'
import MonoLabel from '@/components/ui/MonoLabel'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How ParallelMinds handles information submitted through this website.'
}

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        meta="Placeholder"
        title="Privacy Policy"
        description="This is placeholder text. Replace it with a policy reviewed for your jurisdiction before launch."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-[68ch] space-y-10">
            {[
              {
                heading: 'Information we collect',
                body: 'Placeholder. Describe what the project inquiry form collects and any analytics you run.'
              },
              {
                heading: 'How information is used',
                body: 'Placeholder. Describe why the information is processed and on what legal basis.'
              },
              {
                heading: 'Retention and sharing',
                body: 'Placeholder. Describe how long data is kept and which processors it is shared with.'
              },
              {
                heading: 'Your rights',
                body: 'Placeholder. Describe access, correction, deletion, and how to exercise those rights.'
              }
            ].map((section, i) => (
              <div key={section.heading} className="border-t border-line pt-7">
                <MonoLabel>{String(i + 1).padStart(2, '0')}</MonoLabel>
                <h2 className="display mt-3 text-[1.5rem]">{section.heading}</h2>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">{section.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
