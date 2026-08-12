import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import { faqs } from '@/config/site'

export default function FaqSection() {
  return (
    <section id="faq" className="border-t border-line py-24 sm:py-32" aria-labelledby="faq-title">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>Questions</MonoLabel>
          <MonoLabel className="text-right">{String(faqs.length).padStart(2, '0')} Answers</MonoLabel>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h2 id="faq-title" className="display max-w-[16ch] text-[1.75rem] sm:text-[2.5rem]">
              The Things Clients Ask Before They Commit.
            </h2>
            <p className="mt-6 max-w-[46ch] text-[0.9375rem] leading-relaxed text-ink-soft">
              Straight answers, including the uncomfortable ones. If something here is missing, ask us directly
              and we will answer it the same way.
            </p>
          </div>

          <dl className="border-t border-line">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-line py-7">
                <dt className="display text-[1.125rem] sm:text-[1.25rem]">{faq.question}</dt>
                <dd className="mt-3 max-w-[66ch] text-[0.9375rem] leading-relaxed text-ink-soft">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
