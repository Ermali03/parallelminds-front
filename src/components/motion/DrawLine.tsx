'use client'

import { motion } from 'framer-motion'
import { EASE_OUT } from '@/components/motion/easing'

/**
 * A hairline rule that draws itself left to right when it scrolls into view.
 * Place it inside a `relative` parent; it sits on the parent's top edge.
 */
export default function DrawLine({ className = 'bg-line' }: { className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      data-motion=""
      className={`absolute inset-x-0 top-0 h-px origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.2, ease: EASE_OUT }}
    />
  )
}
