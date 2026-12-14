'use client'

import { useEffect, type ReactNode } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'

/**
 * Page-wide motion setup.
 *
 * Lenis eases mouse-wheel scrolling; touch devices keep their native momentum,
 * and Lenis switches itself off for visitors who prefer reduced motion. It
 * animates in-page anchor jumps without cancelling the link's default action,
 * so the URL hash still updates and keyboard focus still moves to the target.
 */
export default function MotionRoot({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, anchors: true, stopInertiaOnNavigate: true, lerp: 0.12 })
    return () => lenis.destroy()
  }, [])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
