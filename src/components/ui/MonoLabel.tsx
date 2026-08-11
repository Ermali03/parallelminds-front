import { ReactNode } from 'react'

/**
 * The small bracketed monospace markers that caption sections and figures.
 * `tone="invert"` is for night surfaces.
 */
export default function MonoLabel({
  children,
  bracket = true,
  tone = 'default',
  className = ''
}: {
  children: ReactNode
  bracket?: boolean
  tone?: 'default' | 'invert' | 'accent'
  className?: string
}) {
  const toneClass =
    tone === 'invert' ? 'mono-label-invert' : tone === 'accent' ? 'text-accent-ink' : ''

  return (
    <span className={`mono-label ${toneClass} ${className}`}>
      {bracket ? <span aria-hidden="true">[ </span> : null}
      {children}
      {bracket ? <span aria-hidden="true"> ]</span> : null}
    </span>
  )
}
