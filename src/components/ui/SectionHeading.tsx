import { ReactNode } from 'react'
import MonoLabel from '@/components/ui/MonoLabel'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'default',
  as: Tag = 'h2'
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'default' | 'invert'
  as?: 'h1' | 'h2' | 'h3'
}) {
  const invert = tone === 'invert'

  return (
    <div className={align === 'center' ? 'flex flex-col items-center text-center' : ''}>
      {eyebrow ? <MonoLabel tone={invert ? 'invert' : 'default'}>{eyebrow}</MonoLabel> : null}
      <Tag
        className={`display mt-5 text-[2rem] sm:text-[2.75rem] lg:text-[3.5rem] ${
          invert ? 'text-white' : 'text-ink'
        } ${align === 'center' ? 'max-w-[22ch]' : 'max-w-[18ch]'}`}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={`mt-6 max-w-[52ch] text-[0.9375rem] leading-relaxed ${
            invert ? 'text-white/60' : 'text-ink-soft'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
