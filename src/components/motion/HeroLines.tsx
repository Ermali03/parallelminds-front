'use client'

import { motion } from 'framer-motion'
import { EASE_OUT } from '@/components/motion/easing'

const LINES = 14

/** The hero's backdrop contours, drawn in one after another on first load. */
export default function HeroLines() {
  return (
    <svg
      aria-hidden="true"
      data-motion-draw=""
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
      preserveAspectRatio="none"
      viewBox="0 0 1200 700"
    >
      {Array.from({ length: LINES }, (_, i) => (
        <motion.path
          key={i}
          d={`M${-200 + i * 110} 700 C ${200 + i * 70} ${420 - i * 18}, ${560 + i * 40} ${300 - i * 12}, 1400 ${80 + i * 26}`}
          fill="none"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="0.75"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, delay: 0.15 + i * 0.05, ease: EASE_OUT }}
        />
      ))}
    </svg>
  )
}
