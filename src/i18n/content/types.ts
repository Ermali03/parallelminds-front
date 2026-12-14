import type {
  Advantage,
  AutomationArea,
  Commitment,
  EngagementModel,
  Faq,
  NavItem,
  Partner,
  ProcessStage,
  Service,
  TechnologyGroup,
  WorkProject
} from '@/types/site'

/**
 * The full set of translatable site content for one locale.
 *
 * Language-neutral facts (email, url, address, phone, social links, keywords)
 * live in `company` in `src/config/site.ts` and are NOT duplicated here.
 * Structural identifiers that must stay identical across locales — slugs,
 * hrefs, tech stack names, capability names — are kept the same in every
 * locale file so URLs and generated params match.
 */
export type SiteContent = {
  company: {
    tagline: string
    supportingMessage: string
    seoDescription: string
    hours: string
    responseTime: string
    location: string
    serviceAreas: string[]
  }
  nav: NavItem[]
  services: Service[]
  commitments: Commitment[]
  faqs: Faq[]
  workProjects: WorkProject[]
  processStages: ProcessStage[]
  advantages: Advantage[]
  automationAreas: AutomationArea[]
  engagementModels: EngagementModel[]
  partners: Partner[]
  technologyGroups: TechnologyGroup[]
  capabilities: string[]
  ui: UiStrings
}

/** Scattered interface strings that are not part of the structured content above. */
export type UiStrings = {
  skipToContent: string
  nav: { cta: string }
  languageSwitcher: { label: string }
  hero: {
    agencyLabel: string
    threeMinds: string
    title: string
    paragraph: string
    servicesLine: string
    collaborate: string
  }
  capabilityStrip: { title: string }
  homeAbout: {
    label: string
    who: string
    title: string
    figCaption: string
    fig: string
    paragraph: string
    seeMore: string
  }
  services: {
    label: string
    intro: string
    srHeading: string
  }
  work: {
    label: string
    clientConcepts: string
    title: string
    paragraph: string
    seeMore: string
  }
  why: {
    label: string
    positioning: string
    positioningTag: string
    title: string
    paragraph: string
  }
  process: {
    label: string
    fiveStages: string
    title: string
    description: string
  }
  automation: {
    label: string
    automation: string
    titleLead: string
    titleTrail: string
    description: string
    exploreBtn: string
    startBtn: string
  }
  technology: {
    label: string
    stack: string
    title: string
    description: string
  }
  engagement: {
    label: string
    models: string
    title: string
    description: string
    mostCommon: string
    model: string
  }
  faq: {
    label: string
    answers: string
    title: string
    description: string
  }
  contact: {
    contact: string
    projectInquiry: string
    title: string
    description: string
    descriptionShort: string
    emailLabel: string
    locationLabel: string
    responseLabel: string
    whatYouGet: string
  }
  contactForm: {
    name: string
    namePlaceholder: string
    email: string
    emailPlaceholder: string
    company: string
    companyPlaceholder: string
    projectType: string
    projectTypeSelect: string
    projectTypeOptions: { value: string; label: string }[]
    estimatedBudget: string
    estimatedBudgetPlaceholder: string
    timeline: string
    timelinePlaceholder: string
    description: string
    descriptionPlaceholder: string
    consent: string
    submit: string
    submitting: string
    submitAria: string
    success: string
    genericError: string
    networkError: string
    errors: {
      name: string
      email: string
      company: string
      projectType: string
      estimatedBudget: string
      description: string
      consent: string
    }
  }
  footer: {
    general: string
    services: string
    socialMedia: string
    getInTouch: string
    allRights: string
    terms: string
    privacy: string
  }
  pages: {
    about: PageHeaderCopy & {
      partnersLabel: string
      foundersCount: string
      foundersTitle: string
      foundersParagraph: string
    }
    services: PageHeaderCopy & { disciplines: string }
    work: PageHeaderCopy
    contact: PageHeaderCopy
    privacy: PageHeaderCopy & { legal: string; sections: LegalSection[] }
    terms: PageHeaderCopy & { legal: string; sections: LegalSection[] }
  }
  workDetail: {
    overview: string
    conceptNoteLabel: string
    conceptNote: string
    deliveredNoteLabel: string
    deliveredNote: string
    industry: string
    year: string
    services: string
    technology: string
    visitSite: string
    /** Screenshot alt text; `{title}` is replaced with the project name. */
    screenshots: { home: string; mobile: string; inner: string }
    startSimilar: string
    nextProject: string
    serviceEyebrow: string
  }
  serviceDetail: {
    eyebrow: string
    whatWeDeliver: string
    howItRuns: string
    scopeNote: string
    scopeNoteBody: string
    startProject: string
    otherServices: string
  }
  notFound: {
    error: string
    title: string
    paragraph: string
    backHome: string
    getInTouch: string
  }
  metadata: {
    homeTitle: string
    homeDescription: string
  }
}

export type PageHeaderCopy = {
  eyebrow: string
  title: string
  description: string
  meta?: string
  metaTitle?: string
  metaDescription?: string
}

export type LegalSection = { heading: string; body: string }
