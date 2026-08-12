import type { Metadata } from 'next'
import Container from '@/components/ui/Container'
import PageHeader from '@/components/layout/PageHeader'
import MonoLabel from '@/components/ui/MonoLabel'
import { company } from '@/config/site'
import { canonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that apply to use of the ParallelMinds website and to engagements with us.',
  alternates: canonical('/terms'),
  robots: { index: false, follow: true }
}

const sections = [
  {
    heading: 'Use of this site',
    body: `You are welcome to read, share, and reference this website. You may not copy its design or content to present as your own, attempt to disrupt the service, or use it to send unsolicited commercial messages through our contact form.`
  },
  {
    heading: 'Intellectual property',
    body: `The branding, copy, and visual system of this website belong to ${company.name}. Work produced under a client engagement is different: on full payment, ownership of the code, designs, and assets we produce for you transfers to you, along with the accounts and repositories they live in.`
  },
  {
    heading: 'Engagements and quotes',
    body: `Nothing on this website is a binding offer. Descriptions of services, engagement models, and timelines are indicative. Scope, deliverables, price, and schedule are agreed in a written proposal and contract for each engagement, and only that signed document governs the work.`
  },
  {
    heading: 'Confidentiality',
    body: `Anything you share with us while discussing a project is treated as confidential, whether or not an agreement is signed. We will not publish your name, your business details, or any results from our work together without your explicit written permission.`
  },
  {
    heading: 'Liability',
    body: `We deliver work with reasonable skill and care, and we stand behind what we build. To the extent permitted by law, our liability arising from an engagement is limited to the fees paid for that engagement. We are not liable for indirect or consequential losses. Nothing here limits liability that cannot lawfully be limited.`
  },
  {
    heading: 'Governing law and contact',
    body: `These terms are governed by the laws of Kosovo, and disputes fall to the courts of that jurisdiction unless a signed engagement contract states otherwise. Questions about these terms can be sent to ${company.email}.`
  }
]

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        meta="Terms"
        title="Terms of Service"
        description="The terms that apply to using this website, and the principles that apply once we work together."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-[68ch] space-y-10">
            {sections.map((section, i) => (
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
