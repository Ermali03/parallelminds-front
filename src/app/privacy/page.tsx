import type { Metadata } from 'next'
import Container from '@/components/ui/Container'
import PageHeader from '@/components/layout/PageHeader'
import MonoLabel from '@/components/ui/MonoLabel'
import { company } from '@/config/site'
import { canonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How ParallelMinds collects, uses, and protects information submitted through this website.',
  alternates: canonical('/privacy'),
  robots: { index: false, follow: true }
}

const sections = [
  {
    heading: 'Information we collect',
    body: `We collect only what you choose to send us. When you submit the project inquiry form, that is your name, email address, company name, project type, estimated budget, project description, and any timeline you provide. If you email us directly, we hold the contents of that message. We do not buy contact data and we do not collect special categories of personal data.`
  },
  {
    heading: 'How we use it',
    body: `Your information is used for one purpose: to respond to your enquiry, scope the work, and communicate with you about a possible or ongoing engagement. The legal basis is your consent when you submit the form, and our legitimate interest in replying to business enquiries. We do not sell your data, and we do not share it with advertisers.`
  },
  {
    heading: 'Retention and sharing',
    body: `Enquiry data is kept only as long as it is useful for the conversation it started, and for our own records of work quoted. Where we use third-party providers for hosting and email delivery, those providers process data on our behalf under their own agreements. We do not transfer your data to anyone else without telling you first.`
  },
  {
    heading: 'Cookies and analytics',
    body: `This website does not use advertising cookies or cross-site tracking. If we introduce privacy-friendly analytics to understand which pages are useful, it will be limited to aggregated, non-identifying usage data, and this page will be updated before that happens.`
  },
  {
    heading: 'Your rights',
    body: `You can ask us at any time what information we hold about you, request a correction, or ask us to delete it. Send the request to the email address below and we will action it and confirm in writing. If you believe we have handled your data improperly, you are entitled to raise it with your local data protection authority.`
  },
  {
    heading: 'Contact',
    body: `Questions about this policy, or any request relating to your data, can be sent to ${company.email}. We reply within two business days.`
  }
]

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        meta="Privacy"
        title="Privacy Policy"
        description="What we collect when you contact us, why we hold it, and how to have it removed. Plain language, no dark patterns."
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
