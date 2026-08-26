import { ReactNode } from 'react'
import { Link } from '@/i18n/navigation'

type Variant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'invert'

type Props = {
  href?: string
  onClick?: () => void
  children: ReactNode
  variant?: Variant
  className?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
  disabled?: boolean
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-[0.8125rem] font-medium tracking-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-45'

const variants: Record<Variant, string> = {
  /* Ink pill on paper — the default call to action. */
  primary: 'border-ink bg-ink text-white hover:bg-night-soft',
  /* Outlined pill on paper. */
  secondary: 'border-line-strong bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white',
  /* The single loud element in the system; use sparingly. */
  accent: 'border-accent bg-accent text-ink hover:bg-ink hover:border-ink hover:text-white',
  /* Outlined pill on a night surface. */
  ghost: 'border-white/25 bg-transparent text-white hover:border-white hover:bg-white hover:text-ink',
  /* Solid white pill on a night surface. */
  invert: 'border-white bg-white text-ink hover:bg-transparent hover:text-white'
}

export default function Button({
  href,
  onClick,
  children,
  variant = 'primary',
  className,
  type = 'button',
  ariaLabel,
  disabled
}: Props) {
  const classes = [base, variants[variant], className].filter(Boolean).join(' ')

  if (href) {
    // External links (e.g. a project's live site) bypass locale prefixing.
    const external = /^https?:\/\//.test(href) || href.startsWith('mailto:')
    if (external) {
      return (
        <a
          aria-label={ariaLabel}
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      )
    }
    return (
      <Link aria-label={ariaLabel} href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button aria-label={ariaLabel} type={type} onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  )
}
