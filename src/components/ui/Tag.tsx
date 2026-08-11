import { ReactNode } from 'react'

export default function Tag({
  children,
  tone = 'default'
}: {
  children: ReactNode
  tone?: 'default' | 'invert'
}) {
  const toneClass =
    tone === 'invert'
      ? 'border-white/20 text-white/70'
      : 'border-line-strong text-ink-soft'

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[0.6875rem] font-medium tracking-tight ${toneClass}`}
    >
      {children}
    </span>
  )
}
