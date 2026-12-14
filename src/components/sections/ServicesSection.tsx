'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import Container from '@/components/ui/Container'
import MonoLabel from '@/components/ui/MonoLabel'
import Tag from '@/components/ui/Tag'
import Reveal from '@/components/motion/Reveal'
import { EASE_OUT } from '@/components/motion/easing'
import AbstractTile, { type TileVariant } from '@/components/visuals/AbstractTile'
import type { Service } from '@/types/site'

const variants: TileVariant[] = ['orbit', 'grid', 'signal', 'stack', 'aperture', 'mesh']

export default function ServicesSection({
  services,
  label,
  intro,
  srHeading
}: {
  services: Service[]
  label: string
  intro: string
  srHeading: string
}) {
  const [active, setActive] = useState(0)
  const current = services[active]

  return (
    <section id="services" className="border-t border-line py-24 sm:py-32" aria-labelledby="services-title">
      <Container>
        <Reveal className="flex items-start justify-between gap-6">
          <MonoLabel>{label}</MonoLabel>
          <p className="mono-label max-w-[34ch] text-right normal-case">{intro}</p>
        </Reveal>

        <h2 id="services-title" className="sr-only">
          {srHeading}
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          {/* Service list */}
          <ul className="border-t border-line">
            {services.map((service, i) => {
              const isActive = i === active
              return (
                <Reveal as="li" key={service.slug} delay={i * 0.05} className="border-b border-line">
                  <Link
                    href={`/services/${service.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex items-baseline gap-4 py-5"
                  >
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 self-center transition-all duration-200 ${
                        isActive ? 'text-accent-ink opacity-100' : 'opacity-0 -translate-x-2'
                      }`}
                    />
                    <span
                      className={`display flex-1 text-[1.375rem] transition-colors sm:text-[1.75rem] ${
                        isActive ? 'text-ink' : 'text-ink-faint'
                      }`}
                    >
                      {service.title}
                    </span>
                    <span className="mono-label shrink-0">{String(i + 1).padStart(3, '0')}</span>
                  </Link>
                </Reveal>
              )
            })}
          </ul>

          {/* Preview panel for the focused service; re-keyed so each switch eases in. */}
          <motion.div
            key={current.slug}
            data-motion=""
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <div className="grid grid-cols-2 gap-3">
              <AbstractTile variant={variants[active % variants.length]} className="aspect-[4/5] rounded-xl" />
              <AbstractTile
                variant={variants[(active + 2) % variants.length]}
                className="aspect-[4/5] rounded-xl"
              />
            </div>

            <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-soft">{current.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {current.bullets.map((bullet) => (
                <Tag key={bullet}>{bullet}</Tag>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
