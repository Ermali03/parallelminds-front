'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { EASE_OUT } from '@/components/motion/easing'

const elements = { div: motion.div, li: motion.li, article: motion.article }

/**
 * Fades its content up into place the first time it scrolls into view.
 * `data-motion` lets globals.css show it immediately when motion is reduced
 * or JavaScript never runs.
 */
export default function Reveal({
  as = 'div',
  delay = 0,
  className,
  children
}: {
  as?: keyof typeof elements
  delay?: number
  className?: string
  children: ReactNode
}) {
  const Element = elements[as]

  return (
    <Element
      data-motion=""
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
    >
      {children}
    </Element>
  )
}
