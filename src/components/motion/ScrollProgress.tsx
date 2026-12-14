'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

/** Teal hairline along the header's bottom edge showing how far down the page the reader is. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 })

  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
      style={{ scaleX }}
    />
  )
}
