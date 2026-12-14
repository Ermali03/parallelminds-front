import type {
  Advantage,
  AutomationArea,
  Commitment,
  EngagementModel,
  Faq,
  NavItem,
  Partner,
  ProcessStage,
  ProjectScreenshots,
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
      'Because we tell you the truth up front. We do not invent client logos or results — every item in our Work section is labelled for what it is, either delivered client work or an in-house concept project. Alongside that you get a written plan before you commit, full ownership of everything we produce, and direct access to the partners doing the work. Judge us on the plan we send you.'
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
    slug: 'ludent-clinic',
    title: 'LUDent Clinic',
    industry: 'Healthcare · Dental',
    description:
      'A site for a dental and aesthetic clinic where every treatment has its own page, the results gallery still loads fast on a phone, and the clinic edits all of it themselves.',
    services: ['Web design', 'Web development', 'CMS setup', 'SEO foundations'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Sanity CMS', 'Vercel'],
    label: 'Client Project',
    concept: false,
    year: '2026',
    url: 'https://ludentclinic.com',
    overview: [
      'LUDent is a dental and aesthetic clinic in Kosovo. Implants, orthodontics, veneers, whitening, plus the facial aesthetics side. Walk in and it feels closer to a spa than a dental office. That was the thing their old site never managed to show.',
      'So we rebuilt it. Every treatment got its own page instead of one long list. The doctors got real profiles. Before-and-after cases went into a gallery that still loads properly on a phone, which matters more here than it sounds, because almost everyone finds a clinic on their phone. Appointment requests land straight with the clinic.',
      'Anything the team changes often lives in Sanity. Treatments, doctors, new gallery cases: they edit it themselves, no developer in the loop. The site runs on Next.js and Vercel, and there is room to add a second language whenever they want one.'
    ]
  },
  {
    slug: 'lirimi-maintenance-dashboard',
    title: 'Lirimi Maintenance Dashboard',
    industry: 'Property Management',
    description:
      'One dashboard for a property maintenance company: clients, apartments, contracts, and who is allowed to change what. It replaced a stack of spreadsheets.',
    services: ['Product design', 'Web application', 'API development', 'Role-based access'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL'],
    label: 'Client Project',
    concept: false,
    year: '2026',
    overview: [
      'Lirimi looks after apartments and the shared common areas that come with them. Before this, all of it lived in spreadsheets and chat messages. Clients in one file, units in another, and a fair number of contract dates in somebody’s head.',
      'What they wanted was one place the office could actually work from. We built the admin side of it: clients, apartments, contracts, and the user accounts on top. Roles decide who sees what, so an administrator and a staff member do not get the same screen. The whole interface is in Albanian, since that is what the people using it speak all day.',
      'Behind it is a FastAPI backend on Postgres, with JWT auth and a typed layer between the two so the frontend cannot drift out of sync. Nothing exotic. It was built to be added to, because it will be.'
    ]
  },
  {
    slug: 'klinika-ime',
    title: 'Klinika IME',
    industry: 'Healthcare · Vascular & Paediatrics',
    description:
      'A site for a clinic in Prishtina with two specialties, vascular surgery and paediatrics. Every treatment has its own page, and the clinic is a single tap away on a phone.',
    services: ['Web design', 'Web development', 'Information architecture', 'Content structure'],
    stack: ['Next.js', 'React', 'TypeScript', 'Vercel'],
    label: 'Client Project',
    concept: false,
    year: '2026',
    url: 'https://www.klinikaime-ks.com',
    overview: [
      'Klinika IME is a private clinic in Prishtina that does two very different things: vascular surgery, for veins and arteries, and paediatrics. The same site has to work for someone worried about the veins in their legs and for a parent with a sick child, and neither of them should have to dig through the other’s pages.',
      'So the structure follows that split. Vascular surgery divides into veins and arteries, and each of the fifteen treatments, from laser and radiofrequency ablation to carotid stenting and childhood vaccinations, has its own page explaining what it is and when it is recommended. The specialty pages answer what people want to know before a first visit: when to see a specialist, how the examination works, and what happens at the consultation.',
      'The whole site is in Albanian, the language its patients search in. On a phone, calling the clinic, sending an email, or getting directions is a single tap. It is a lean Next.js build on Vercel with no CMS to keep patched: treatments, the team, and opening hours live in typed data files, so adding a procedure is a small change that is easy to review.'
    ]
  },
  {
    slug: 'krt-gutachten',
    title: 'KRT Gutachten',
    industry: 'Automotive · Vehicle Assessment',
    description:
      'A rebuild for an independent vehicle damage assessor in Ulm and Hamm. Drivers book an on-site inspection in a few steps, and KRT calls them back to confirm.',
    services: ['Web design', 'Web development', 'Booking flow', 'Local SEO'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WhatsApp Cloud API', 'Google Places API', 'Vercel'],
    label: 'Client Project',
    concept: false,
    year: '2026',
    url: 'https://www.krt-gutachten.de',
    overview: [
      'KRT is an independent vehicle damage assessor, a Kfz-Gutachter, working out of Ulm and Hamm in Germany. After an accident they come to the car, whether it is at home, at work, or already at the garage, and write the report the claim needs. We replaced their old WordPress site with one built around a single job: getting a driver who has just had an accident to a booked inspection.',
      'Booking opens with one question: did you cause the accident? If you did, your own insurer decides on the assessment, so the site explains that and stops, instead of collecting a request KRT cannot take. Everyone else picks a day and a time window and says where the vehicle is. The request goes straight to KRT, with an alert sent to the owner’s phone over WhatsApp, and they call back to confirm.',
      'Most people look for an assessor in their own town, so there is a page for each of the seven services, a landing page each for Ulm and Hamm, and pages for the towns around them, each with its own text rather than a copy with the name swapped. Google reviews come in from their profile, a consent banner keeps analytics and maps switched off until the visitor agrees, and structured data gives search engines, AI search included, the facts to cite.'
    ]
  },
  {
    slug: 'concept-project-aurora',
    title: 'Aurora Platform',
    industry: 'Business SaaS',
    description:
      'An operations dashboard built to answer one question fast: what needs attention today. Everything else is a click away instead of on the first screen.',
    services: ['UI/UX design', 'Web application', 'Automation workflows'],
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis'],
    label: 'Concept Project',
    concept: true,
    overview: [
      'Most operations dashboards have the same flaw. They show everything, equally, all the time. So the person opening it at 9am scans twenty tiles looking for the two that actually changed overnight.',
      'Aurora is our attempt at the opposite. The first screen carries what needs a decision today and nothing else. The rest still exists, one level down, where it is not competing for attention. Working out what gets demoted is most of the design effort here, and it is usually the part that gets skipped.',
      'Next.js and TypeScript on the front, FastAPI behind it, Postgres for the record, Redis for the counts that would otherwise be recalculated on every single page load. We built it in-house to test the idea, so there is no client and no real data in it.'
    ]
  },
  {
    slug: 'concept-project-violet-ops',
    title: 'VioletOps',
    industry: 'AI Automation',
    description:
      'An internal queue where the AI sorts the incoming work and drafts a reply, then waits for a person to approve it. The team checks instead of triages.',
    services: ['AI integration', 'Automation', 'Systems design'],
    stack: ['React', 'Node.js', 'Python', 'FastAPI', 'OpenAI'],
    label: 'Concept Project',
    concept: true,
    overview: [
      'Support and operations teams lose a surprising share of the day to sorting. Read the request, decide whose problem it is, write more or less the same reply you wrote three times last week.',
      'VioletOps takes that first pass. It reads what came in, routes it, drafts a response, and then stops. A person approves, edits, or bins it, and nothing reaches a customer without that step. That pause is deliberate. An AI queue that sends on its own fails far more expensively than it saves, and one bad automated reply costs more trust than a week of saved time is worth.',
      'React and Node on the front, Python and FastAPI behind, with the model calls kept behind their own boundary so a provider can be swapped without unpicking the workflow. This one is an in-house build, not a client system.'
    ]
  },
  {
    slug: 'concept-project-nova-commerce',
    title: 'Nova Commerce',
    industry: 'E-commerce',
    description:
      'A storefront where the product page loads before the visitor gives up, and the marketing team can change a campaign without booking developer time.',
    services: ['Web design', 'Performance optimization', 'CMS strategy'],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe', 'Vercel'],
    label: 'Concept Project',
    concept: true,
    overview: [
      'A lot of storefronts lose the visitor before the product page has finished drawing. Heavy images, a stack of third-party scripts loading ahead of the content, and the person is already gone.',
      'Nova treats speed as a design constraint rather than something measured at the end and apologised for. Product pages are rendered statically, images are sized for the device that asked for them, and analytics loads only once the page is usable. The other half of it is the content side. Campaigns, copy, and landing pages belong to the marketing team, because a storefront that needs a developer to change a price is a storefront that quietly stops getting updated.',
      'Next.js on Vercel, Stripe for checkout, and a CMS layer over anything that changes more than once a quarter. Built in-house as a concept, so no real orders ever went through it.'
    ]
  },
  {
    slug: 'concept-project-kinetica',
    title: 'Kinetica Systems',
    industry: 'Logistics',
    description:
      'The six tools a dispatch team opens every morning, pulled onto one screen. Same data, one place to look, and nobody rebuilding the picture by hand.',
    services: ['Product design', 'Integrations', 'Reporting'],
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Docker', 'Azure'],
    label: 'Concept Project',
    concept: true,
    overview: [
      'A dispatch team starts the morning in half a dozen tabs. The tracking tool, the order system, a shared sheet somebody maintains by hand, email, and one or two more depending on the client.',
      'Kinetica pulls them onto one screen. Not by replacing any of them, which never works and always gets proposed, but by reading from each and assembling the combined view. The integrations are not the hard part. The hard part is what to show when two systems disagree about the same shipment, and we chose to surface the conflict rather than silently pick a winner. An operator who knows the data is contradicting itself can act on that. One who is shown a confident wrong number cannot.',
      'NestJS handles the connectors, Postgres holds the reconciled view, and it runs in Docker on Azure. Concept work, so the connectors read sample data rather than a real fleet.'
    ]
  }
]

const screenshotsOf = (slug: string): ProjectScreenshots => ({
  home: `/work/${slug}/home.webp`,
  mobile: `/work/${slug}/mobile.webp`,
  inner: `/work/${slug}/inner.webp`
})

/*
 * Screenshots of the live sites, keyed by project slug and shared by every
 * locale. The login-gated Lirimi dashboard and the concepts have none, so they
 * keep the abstract artwork.
 */
export const projectScreenshots: Partial<Record<string, ProjectScreenshots>> = {
  'ludent-clinic': screenshotsOf('ludent-clinic'),
  'klinika-ime': screenshotsOf('klinika-ime'),
  'krt-gutachten': screenshotsOf('krt-gutachten')
}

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
