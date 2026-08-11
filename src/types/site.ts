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
}

export type Founder = {
  name: string
  role: string
  bio: string
  socials: { label: string; href: string }[]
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
