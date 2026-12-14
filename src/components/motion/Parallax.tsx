'use client'

import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Drifts its content vertically by up to `distance` pixels while it crosses
 * the viewport. Transform-only, so it stays on the compositor.
 */
export default function Parallax({
  distance = 24,
  className,
  children
}: {
  distance?: number
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance])

  return (
    <motion.div ref={ref} data-motion="" style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}
