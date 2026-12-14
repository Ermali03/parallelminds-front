'use client'

import { createContext, useContext, useRef, type ReactNode } from 'react'
import { motion, motionValue, useScroll, useTransform, type MotionValue } from 'framer-motion'

/** How far the page has scrolled past the hero: 0 at rest, 1 once it has left the viewport. */
const HeroExitProgress = createContext<MotionValue<number>>(motionValue(0))

/** Eases the hero card back as the page scrolls past it. */
export function HeroStage({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])

  return (
    <HeroExitProgress.Provider value={scrollYProgress}>
      <motion.div ref={ref} data-motion="" style={{ scale, transformOrigin: '50% 0%' }} className={className}>
        {children}
      </motion.div>
    </HeroExitProgress.Provider>
  )
}

/** Hero content that drifts down and fades while its HeroStage scrolls away. */
export function HeroExit({ className, children }: { className?: string; children: ReactNode }) {
  const progress = useContext(HeroExitProgress)
  const y = useTransform(progress, [0, 1], [0, 80])
  const opacity = useTransform(progress, [0, 0.8], [1, 0.25])

  return (
    <motion.div data-motion="" style={{ y, opacity }} className={className}>
      {children}
    </motion.div>
  )
}
