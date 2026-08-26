'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { useLocale } from 'next-intl'
import { Check, ChevronDown } from 'lucide-react'
import { usePathname, useRouter } from '@/i18n/navigation'
import { routing, localeMeta, type Locale } from '@/i18n/routing'

export default function LanguageSwitcher({ label }: { label: string }) {
  const locale = useLocale() as Locale
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const ref = useRef<HTMLDivElement>(null)

  const current = localeMeta[locale] ?? localeMeta[routing.defaultLocale]

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const switchTo = (next: Locale) => {
    setOpen(false)
    if (next === locale) return
    // Preserve the current path, swap only the locale.
    startTransition(() => {
      router.replace(pathname, { locale: next })
    })
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        disabled={isPending}
        className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-2 text-[0.8125rem] font-medium tracking-tight text-ink transition-colors hover:border-ink disabled:opacity-60"
      >
        <span aria-hidden="true" className="text-[1rem] leading-none">
          {current.flag}
        </span>
        <span>{current.short}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-line bg-paper py-1.5 shadow-xl shadow-black/5"
        >
          {routing.locales.map((code) => {
            const meta = localeMeta[code]
            const active = code === locale
            return (
              <li key={code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => switchTo(code)}
                  className={`flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-[0.875rem] tracking-tight transition-colors hover:bg-card ${
                    active ? 'text-ink' : 'text-ink-soft'
                  }`}
                >
                  <span aria-hidden="true" className="text-[1.125rem] leading-none">
                    {meta.flag}
                  </span>
                  <span className="flex-1">{meta.label}</span>
                  {active ? <Check size={15} aria-hidden="true" className="text-accent-ink" /> : null}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
