export type NavItem = { label: string; href: string }

export type Service = {
  slug: string
  title: string
  description: string
  bullets: string[]
}

export type WorkProject = {
  slug: string
  title: string
  industry: string
  description: string
  services: string[]
  stack: string[]
  label: string
  /* Concept projects carry the in-house disclaimer; delivered work does not. */
  concept: boolean
  year?: string
  url?: string
  overview?: string[]
}

/** Screenshots of a delivered project's live site: desktop and phone homepage, plus one inner page. */
export type ProjectScreenshots = { home: string; mobile: string; inner: string }

export type Partner = {
  discipline: string
  focus: string
  description: string
}

export type ProcessStage = { title: string; description: string }

export type Advantage = { title: string; description: string }

export type AutomationArea = { title: string; description: string }

export type EngagementModel = {
  slug: string
  name: string
  summary: string
  bestFor: string
  includes: string[]
  cta: { label: string; href: string }
  featured?: boolean
}

export type TechnologyGroup = { name: string; items: string[] }

export type Faq = { question: string; answer: string }

export type Commitment = { title: string; description: string }
