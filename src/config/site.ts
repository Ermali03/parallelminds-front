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

export const company = {
  name: 'ParallelMinds L.L.C.',
  shortName: 'ParallelMinds',
  wordmark: 'PARALLELMINDS',
  tagline: 'Three Minds. Infinite Possibilities.',
  supportingMessage: 'We design, build, and automate digital products that move businesses forward.',
  seoDescription:
    'ParallelMinds is a digital agency building fast websites, web and mobile applications, AI automation, and SaaS products, and managing social media content and video production. Strategy, design, engineering, and content in one team.',
  email: 'info@parallelminds.de',
  url: 'https://parallelminds.de',
  location: 'Ferizaj 70000 Kosovo XK',
  address: {
    locality: 'Ferizaj',
    postalCode: '70000',
    countryCode: 'XK',
    countryName: 'Kosovo'
  },
  hours: 'Monday – Friday · 09:00 – 18:00',
  responseTime: 'Replies within 2 business days',
  serviceAreas: ['Kosovo', 'European Union', 'Remote worldwide'],
  keywords: [
    'digital agency',
    'digital product agency',
    'web development agency',
    'web design agency',
    'AI automation agency',
    'SaaS development company',
    'mobile app development',
    'UI UX design agency',
    'Next.js development agency',
    'business process automation',
    'social media management agency',
    'social media content creation',
    'video editing services',
    'content marketing agency',
    'software agency Kosovo',
    'digital agency Europe'
  ]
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
  { label: 'GitHub', href: 'https://github.com/Parallel-Minds-LLC' },
  { label: 'Instagram', href: 'https://www.instagram.com/parallelmindsllc/' }
]

export const services: Service[] = [
  {
    slug: 'web-design-development',
    title: 'Web Design & Development',
    description:
      'Fast, modern, conversion-focused websites built around your business — designed to rank, load quickly, and turn visitors into enquiries.',
    bullets: ['Design systems', 'Core Web Vitals performance', 'SEO-ready builds']
  },
  {
    slug: 'web-mobile-applications',
    title: 'Web & Mobile Applications',
    description:
      'Scalable web and mobile applications designed for real users and long-term growth, not just a launch-day demo.',
    bullets: ['User-centric UX', 'Scalable architecture', 'Reliable releases']
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    description:
      'Intelligent systems and AI workflows that cut repetitive work, connect the tools you already pay for, and give your team hours back.',
    bullets: ['AI agent workflows', 'Tool integrations', 'Operational reporting']
  },
  {
    slug: 'saas-product-development',
    title: 'SaaS Product Development',
    description:
      'Complete SaaS product development — from early concept and architecture through to a production system you can sell.',
    bullets: ['Roadmaps to release', 'Product instrumentation', 'Security-minded delivery']
  },
  {
    slug: 'ui-ux-product-design',
    title: 'UI/UX & Product Design',
    description:
      'Clear, intuitive interfaces that make complex products easy to use — and easy for your team to keep building on.',
    bullets: ['UX strategy', 'Interactive prototypes', 'Design-to-build consistency']
  },
  {
    slug: 'integrations-infrastructure',
    title: 'Integrations & Infrastructure',
    description:
      'Reliable APIs, payments, cloud services, analytics, and business-system integrations that hold up under real traffic.',
    bullets: ['API integrations', 'Cloud infrastructure', 'Observability and monitoring']
  },
  {
    slug: 'social-media-management',
    title: 'Social Media Management',
    description:
      'Content that keeps your brand visible — posts, reels, and video edits planned, produced, and published on a schedule you can actually rely on.',
    bullets: ['Content calendars', 'Post & reel design', 'Video editing', 'Scheduling and publishing']
  }
]

export const commitments: Commitment[] = [
  {
    title: 'A reply within two business days',
    description: 'Every enquiry gets read by one of the partners, not a sales queue. You will hear back either way.'
  },
  {
    title: 'A written plan before any invoice',
    description: 'Scope, approach, timeline, and cost in writing first. You decide with the numbers in front of you.'
  },
  {
    title: 'You own everything we produce',
    description: 'Code, designs, and accounts are yours. No lock-in, no licence you have to keep paying us for.'
  },
  {
    title: 'One point of contact throughout',
    description: 'You talk directly to the people doing the work — no account manager relaying messages.'
  }
]

export const faqs: Faq[] = [
  {
    question: 'What does ParallelMinds actually do?',
    answer:
      'We are a digital product agency. We design and build websites, web and mobile applications, and SaaS products, and we automate the manual work around them using AI and system integrations. Strategy, design, and engineering sit in one team, so nothing gets lost in a handover.'
  },
  {
    question: 'You are a new agency — why should we trust you with this?',
    answer:
      'Because we tell you the truth up front. We do not invent client logos or results, and everything in our Work section is clearly labelled as a concept project. What we offer instead is a written plan before you commit, full ownership of everything we produce, and direct access to the partners doing the work. Judge us on the plan we send you.'
  },
  {
    question: 'How much does a project cost?',
    answer:
      'It depends on scope, and we will not pretend otherwise. After a short conversation we send a written proposal with a fixed scope and a clear price, so you are never guessing. Smaller marketing websites and larger custom platforms sit at very different points, which is why we quote per engagement rather than publishing a fixed price list.'
  },
  {
    question: 'How long does a project take?',
    answer:
      'A focused marketing website is usually measured in weeks; a custom application or SaaS platform in months. We give you a stage-by-stage timeline in the proposal, and you see working progress throughout rather than waiting for one big reveal at the end.'
  },
  {
    question: 'Who owns the code and the designs?',
    answer:
      'You do. Repositories, design files, domains, and cloud accounts are handed over in your name, with documentation. If you ever want to move to another team, nothing about our setup stops you.'
  },
  {
    question: 'What happens after launch?',
    answer:
      'We stay available. Every project ends with a support window, and most clients continue on a monthly retainer for maintenance, monitoring, and ongoing improvements. Launch is the point where the useful data starts arriving, so it is the worst possible moment to disappear.'
  },
  {
    question: 'Can you run our social media as well as build the site?',
    answer:
      'Yes, and the two work better together. We plan content calendars, design posts and reels, edit video, and publish on a schedule so your channels stay active without someone on your team having to think about it every morning. Because we also build the website, the messaging, visuals, and landing pages stay consistent instead of pulling in different directions.'
  },
  {
    question: 'Do you work with clients outside Kosovo?',
    answer:
      'Yes. We are based in Ferizaj, Kosovo, and work remotely with clients across the European Union and beyond. Everything runs through shared documents, scheduled calls, and visible progress, so distance is not a factor in how the work gets done.'
  },
  {
    question: 'How do we start?',
    answer:
      'Send us the project inquiry form or an email describing what you want to build, improve, or automate. We reply within two business days with our reading of the problem, the path we would take, and what it would involve. There is no charge for that conversation.'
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

export const partners: Partner[] = [
  {
    discipline: 'Strategy & Product',
    focus: 'What gets built, and why',
    description:
      'Turns a business goal into a scope a team can actually deliver. Owns priorities, requirements, and the trade-offs that decide whether a project ships on time or drifts.'
  },
  {
    discipline: 'Design & Experience',
    focus: 'How it feels to use',
    description:
      'Owns the interface, the user journey, and the design system behind them. Makes complex products legible, so people can use them without being trained first.'
  },
  {
    discipline: 'Engineering & Infrastructure',
    focus: 'How it holds up',
    description:
      'Owns architecture, code quality, integrations, and everything that has to keep running after launch. Builds for the second year, not just the first release.'
  }
]

export const technologyGroups: TechnologyGroup[] = [
  { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { name: 'Backend', items: ['Laravel', 'Node.js', 'NestJS', 'Python', 'FastAPI'] },
  { name: 'Data & Infrastructure', items: ['PostgreSQL', 'Redis', 'Docker', 'Railway', 'Vercel', 'Azure'] },
  { name: 'Business & AI', items: ['Stripe', 'Supabase', 'OpenAI', 'Automation platforms', 'Analytics'] },
  {
    name: 'Content & Social',
    items: ['Figma', 'Adobe Premiere Pro', 'After Effects', 'Meta Business Suite', 'Scheduling tools']
  }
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
  'Automation',
  'Social Media',
  'Video Editing'
]
