import type { Metadata } from 'next'
import Container from '@/components/ui/Container'
import PageHeader from '@/components/layout/PageHeader'
import MonoLabel from '@/components/ui/MonoLabel'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that apply to use of the ParallelMinds website.'
}

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        meta="Placeholder"
        title="Terms of Service"
        description="This is placeholder text. Replace it with terms reviewed for your jurisdiction before launch."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-[68ch] space-y-10">
            {[
              { heading: 'Use of this site', body: 'Placeholder. Describe acceptable use of the website.' },
              {
                heading: 'Intellectual property',
                body: 'Placeholder. Describe ownership of site content and of work produced under engagement.'
              },
              {
                heading: 'Engagements and quotes',
                body: 'Placeholder. Clarify that information on this site is not a binding offer and that scope and pricing are agreed per contract.'
              },
              {
                heading: 'Liability',
                body: 'Placeholder. Describe limitations of liability and governing law.'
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
