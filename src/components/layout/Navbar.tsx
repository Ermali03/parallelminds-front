'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { Link, usePathname } from '@/i18n/navigation'
import { company } from '@/config/site'
import type { NavItem } from '@/types/site'
import LanguageSwitcher from '@/components/layout/LanguageSwitcher'
import ScrollProgress from '@/components/motion/ScrollProgress'

const CTA_HREF = '/contact'

export default function Navbar({
  nav,
  cta,
  switcherLabel
}: {
  nav: NavItem[]
  cta: string
  switcherLabel: string
}) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={[
        'sticky top-0 z-50 transition-colors duration-300',
        scrolled || open ? 'border-b border-line bg-paper/80 backdrop-blur-xl' : 'border-b border-transparent'
      ].join(' ')}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center" aria-label={`${company.name} — home`}>
          <Image
            src="/logo/logo-horizontal.svg"
            alt={company.name}
            width={2559}
            height={418}
            priority
            className="h-6 w-auto sm:h-7"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const active = item.href === pathname
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-[0.8125rem] tracking-tight transition-colors ${
                  active ? 'text-ink' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={CTA_HREF}
            className="hidden rounded-full bg-ink px-5 py-2.5 text-[0.8125rem] font-medium tracking-tight text-white transition-colors hover:bg-accent hover:text-ink sm:inline-flex"
          >
            {cta}
          </Link>

          <LanguageSwitcher label={switcherLabel} />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink lg:hidden"
          >
            {open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-paper lg:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-[1440px] px-5 py-4 sm:px-8">
            <ul>
              {nav.map((item) => (
                <li key={item.href} className="border-b border-line last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-[1.375rem] tracking-[-0.03em]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={CTA_HREF}
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3.5 text-[0.875rem] font-medium text-white"
            >
              {cta}
            </Link>
          </nav>
        </div>
      ) : null}

      <ScrollProgress />
    </header>
  )
}
