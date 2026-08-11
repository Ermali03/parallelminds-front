import type {
  Advantage,
  AutomationArea,
  EngagementModel,
  Founder,
  NavItem,
  ProcessStage,
  Service,
  TechnologyGroup,
  WorkProject
} from '@/types/site'

export const company = {
  name: 'ParallelMinds L.L.C.',
  shortName: 'ParallelMinds',
  wordmark: 'PARALLELMINDS',
  tagline: 'Three Minds. Infinite Possibilities.',
  supportingMessage: 'We design, build, and automate digital products that move businesses forward.',
  email: 'info@parallelminds.de',
  /* Placeholder — replace with the production domain before launch. */
  url: 'https://parallelminds.de',
  /* Placeholder — replace with the real registered location. */
  location: 'Location Placeholder',
  hours: 'Monday – Friday · 09:00 – 18:00'
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
]

export const socialLinks: NavItem[] = [
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'X', href: '#' }
]

export const services: Service[] = [
  {
    slug: 'web-design-development',
    title: 'Web Design & Development',
    description: 'Fast, modern, conversion-focused websites built around your business.',
    bullets: ['Design systems', 'Performance optimization', 'SEO-ready builds']
  },
  {
    slug: 'web-mobile-applications',
    title: 'Web & Mobile Applications',
    description: 'Scalable applications designed for real users and long-term growth.',
    bullets: ['User-centric UX', 'Scalable architecture', 'Reliable releases']
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    description: 'Intelligent systems that reduce repetitive work and improve operations.',
    bullets: ['AI agent workflows', 'Tool integrations', 'Operational reporting']
  },
  {
    slug: 'saas-product-development',
    title: 'SaaS Product Development',
    description: 'Complete product development—from early concept to production.',
    bullets: ['Roadmaps to release', 'Product instrumentation', 'Security-minded delivery']
  },
  {
    slug: 'ui-ux-product-design',
    title: 'UI/UX & Product Design',
    description: 'Clear, intuitive interfaces that make complex products easy to use.',
    bullets: ['UX strategy', 'Interactive prototypes', 'Design-to-build consistency']
  },
  {
    slug: 'integrations-infrastructure',
    title: 'Integrations & Infrastructure',
    description: 'Reliable APIs, payments, cloud services, analytics, and business-system integrations.',
    bullets: ['API integrations', 'Cloud infrastructure', 'Observability and monitoring']
  }
]

export const workProjects: WorkProject[] = [
  {
    slug: 'concept-project-aurora',
    title: 'Aurora Platform',
    industry: 'Business SaaS',
    description: 'A premium dashboard experience designed to make operations measurable and actionable.',
    services: ['UI/UX design', 'Web application', 'Automation workflows'],
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis'],
    label: 'Concept Project'
  },
  {
    slug: 'concept-project-violet-ops',
    title: 'VioletOps',
    industry: 'AI Automation',
    description: 'An AI-assisted internal workflow that reduces repetitive triage and improves team throughput.',
    services: ['AI integration', 'Automation', 'Systems design'],
    stack: ['React', 'Node.js', 'Python', 'FastAPI', 'OpenAI'],
    label: 'Concept Project'
  },
  {
    slug: 'concept-project-nova-commerce',
    title: 'Nova Commerce',
    industry: 'E-commerce',
    description: 'A conversion-focused storefront experience with scalable content operations.',
    services: ['Web design', 'Performance optimization', 'CMS strategy'],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe', 'Vercel'],
    label: 'Concept Project'
  },
  {
    slug: 'concept-project-kinetica',
    title: 'Kinetica Systems',
    industry: 'Logistics',
    description: 'A connected operations view that turns scattered tooling into one legible daily workflow.',
    services: ['Product design', 'Integrations', 'Reporting'],
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Docker', 'Azure'],
    label: 'Concept Project'
  }
]

export const processStages: ProcessStage[] = [
  { title: 'Discover', description: 'Understand the business, audience, challenges, and goals.' },
  { title: 'Define', description: 'Establish requirements, priorities, architecture, and project scope.' },
  { title: 'Design', description: 'Create the visual system, user experience, and interactive prototype.' },
  { title: 'Build', description: 'Develop, integrate, test, and optimize the complete product.' },
  { title: 'Launch & Grow', description: 'Deploy, monitor, improve, and provide ongoing support.' }
]

export const advantages: Advantage[] = [
  {
    title: 'Product-focused thinking',
    description: 'We start from the outcome the business needs, not from a list of screens to produce.'
  },
  {
    title: 'Design and engineering together',
    description: 'The people designing it and the people building it are in the same conversation.'
  },
  {
    title: 'Clear communication',
    description: 'Plain updates, visible progress, and decisions you can actually follow.'
  },
  {
    title: 'Long-term technical partnership',
    description: 'We stay after launch — maintaining, measuring, and improving what we shipped.'
  }
]

export const automationAreas: AutomationArea[] = [
  { title: 'Customer support', description: 'Triage, routing, and drafted responses that keep humans in control.' },
  { title: 'Lead management', description: 'Capture, enrich, and route inbound interest without manual re-entry.' },
  { title: 'Internal workflows', description: 'Approvals, handoffs, and status updates that run on their own.' },
  { title: 'Reporting', description: 'Scheduled, reliable reporting pulled from the systems you already use.' },
  { title: 'Content operations', description: 'Structured pipelines for producing, reviewing, and publishing content.' },
  { title: 'Data processing', description: 'Cleaning, transforming, and moving data between tools on a schedule.' },
  { title: 'Third-party integrations', description: 'Connecting the platforms your team works in every day.' }
]

export const engagementModels: EngagementModel[] = [
  {
    slug: 'project',
    name: 'Project Based',
    summary: 'A defined scope with a fixed timeline, agreed before work starts.',
    bestFor: 'Best for a launch with clear boundaries.',
    includes: [
      'Discovery and scope definition',
      'Design and build to an agreed release',
      'Handover documentation',
      'Post-launch support window'
    ],
    cta: { label: 'Request a scope', href: '/contact' }
  },
  {
    slug: 'retainer',
    name: 'Monthly Retainer',
    summary: 'A recurring block of capacity for teams shipping continuously.',
    bestFor: 'Best for products that keep evolving.',
    includes: [
      'Reserved monthly capacity',
      'Rolling roadmap and prioritization',
      'Design and engineering in one team',
      'Ongoing maintenance and monitoring'
    ],
    cta: { label: 'Discuss a retainer', href: '/contact' },
    featured: true
  },
  {
    slug: 'embedded',
    name: 'Embedded Team',
    summary: 'We work inside your process, tools, and rituals as an extension of your team.',
    bestFor: 'Best for scaling an existing product team.',
    includes: [
      'Dedicated people, your workflow',
      'Your tooling and code standards',
      'Architecture and technical review',
      'Knowledge transfer throughout'
    ],
    cta: { label: 'Talk about capacity', href: '/contact' }
  }
]

export const founders: Founder[] = [
  {
    name: 'Name Placeholder',
    role: 'Role Placeholder',
    bio: 'Short biography placeholder.',
    socials: [{ label: 'LinkedIn', href: '#' }]
  },
  {
    name: 'Name Placeholder',
    role: 'Role Placeholder',
    bio: 'Short biography placeholder.',
    socials: [{ label: 'LinkedIn', href: '#' }]
  },
  {
    name: 'Name Placeholder',
    role: 'Role Placeholder',
    bio: 'Short biography placeholder.',
    socials: [{ label: 'LinkedIn', href: '#' }]
  }
]

export const technologyGroups: TechnologyGroup[] = [
  { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { name: 'Backend', items: ['Laravel', 'Node.js', 'NestJS', 'Python', 'FastAPI'] },
  { name: 'Data & Infrastructure', items: ['PostgreSQL', 'Redis', 'Docker', 'Railway', 'Vercel', 'Azure'] },
  { name: 'Business & AI', items: ['Stripe', 'Supabase', 'OpenAI', 'Automation platforms', 'Analytics'] }
]

/* Capabilities we work with — deliberately not presented as partnerships. */
export const capabilities: string[] = [
  'React',
  'Next.js',
  'Laravel',
  'Python',
  'FastAPI',
  'Node.js',
  'AI Integrations',
  'Cloud Infrastructure',
  'Automation'
]
