import { ReactNode } from 'react'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'

export default function PageHeader({
  eyebrow,
  title,
  description,
  meta
}: {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  meta?: ReactNode
}) {
  return (
    <section className="border-b border-line pb-16 pt-14 sm:pb-20 sm:pt-20">
      <Container>
        <div className="flex items-start justify-between gap-6">
          <MonoLabel>{eyebrow}</MonoLabel>
          {meta ? <MonoLabel className="text-right">{meta}</MonoLabel> : null}
        </div>

        <h1 className="display mt-12 max-w-[16ch] text-[2.25rem] sm:text-[3.25rem] lg:text-[4rem]">{title}</h1>

        {description ? (
          <p className="mt-7 max-w-[58ch] text-[1rem] leading-relaxed text-ink-soft">{description}</p>
        ) : null}
      </Container>
    </section>
  )
}
