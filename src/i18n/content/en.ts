import {
  advantages,
  automationAreas,
  capabilities,
  commitments,
  company,
  engagementModels,
  faqs,
  navItems,
  partners,
  processStages,
  services,
  technologyGroups,
  workProjects
} from '@/config/site'
import type { SiteContent } from './types'

/**
 * English is the source content. Structured data is reused directly from the
 * neutral `site.ts` config so there is a single source of truth for slugs and
 * the English copy; `de.ts` and `sq.ts` mirror this shape with translations.
 */
const en: SiteContent = {
  company: {
    tagline: company.tagline,
    supportingMessage: company.supportingMessage,
    seoDescription: company.seoDescription,
    hours: company.hours,
    responseTime: company.responseTime,
    location: company.location,
    serviceAreas: company.serviceAreas
  },
  nav: navItems,
  services,
  commitments,
  faqs,
  workProjects,
  processStages,
  advantages,
  automationAreas,
  engagementModels,
  partners,
  technologyGroups,
  capabilities,
  ui: {
    skipToContent: 'Skip to content',
    nav: { cta: 'Start a Project' },
    languageSwitcher: { label: 'Language' },
    hero: {
      agencyLabel: 'Digital Product Agency',
      threeMinds: 'Three Minds',
      title: 'We Build Digital Products That Move Businesses Forward.',
      paragraph:
        'ParallelMinds is a digital product agency. We bring strategy, design, engineering, and AI automation together to turn ambitious ideas into websites, applications, and SaaS products that earn their place in the business.',
      servicesLine: 'Websites · Applications · AI · Automation · Social',
      collaborate: 'Let’s Collaborate'
    },
    capabilityStrip: { title: 'Capabilities we build with — not partnerships' },
    homeAbout: {
      label: 'A Different Kind of Agency',
      who: 'Who We Are',
      title: 'Built by Three Minds That Believe Better Products Come From Better Collaboration.',
      figCaption: 'Strategy · Design · Engineering',
      fig: 'Fig. 01',
      paragraph:
        'ParallelMinds combines technical experience, creative thinking, and business understanding to build digital products with purpose. Three partners, three ways of looking at the same problem, one outcome the business can actually use.',
      seeMore: 'See more'
    },
    services: {
      label: 'Our Services',
      intro: 'We craft brand identities and digital experiences with precision, clarity and restraint.',
      srHeading: 'Our services'
    },
    work: {
      label: 'Selected Work',
      clientConcepts: 'Client Projects & Concepts',
      title: 'Our Work Doesn’t Fade. It Stays With You.',
      paragraph:
        'Client projects we have shipped, alongside concept work built in-house — each labelled for what it is, so you always know what you are looking at.',
      seeMore: 'See more'
    },
    why: {
      label: 'What We Stand For',
      positioning: 'Positioning',
      positioningTag: 'Positioning',
      title: 'Different Perspectives. One Focused Outcome.',
      paragraph:
        'ParallelMinds was created by three partners who think differently about the same problem — across strategy, design, technology, and execution. That friction is the point: it is what keeps the work honest and the result focused.'
    },
    process: {
      label: 'How We Work',
      fiveStages: 'Five Stages',
      title: 'Five Stages, No Surprises.',
      description:
        'Every engagement runs through the same sequence, so you always know what is happening now and what comes next.'
    },
    automation: {
      label: 'AI & Automation',
      automation: 'Automation',
      titleLead: 'Less Repetition.',
      titleTrail: 'More Momentum.',
      description:
        'We build intelligent workflows that connect your tools, reduce manual work, and help your team operate more efficiently.',
      exploreBtn: 'Explore AI & Automation',
      startBtn: 'Start a Project'
    },
    technology: {
      label: 'Technology',
      stack: 'Stack',
      title: 'The Tools We Reach For.',
      description:
        'Chosen for longevity and maintainability, not novelty. Everything here is defined in one configuration file so it stays current.'
    },
    engagement: {
      label: 'Working Together',
      models: 'Engagement Models',
      title: 'Work Scaled to Your Needs, Ready When You Are.',
      description:
        'Three ways to work with us. Pricing is quoted per engagement once scope is clear — we would rather give you a real number than a placeholder one.',
      mostCommon: 'Most Common',
      model: 'Model'
    },
    faq: {
      label: 'Questions',
      answers: 'Answers',
      title: 'The Things Clients Ask Before They Commit.',
      description:
        'Straight answers, including the uncomfortable ones. If something here is missing, ask us directly and we will answer it the same way.'
    },
    contact: {
      contact: 'Contact',
      projectInquiry: 'Project Inquiry',
      title: 'Have an Idea? Let’s Build It Together.',
      description:
        'Tell us what you want to create, improve, or automate. We’ll help you identify the right path forward.',
      descriptionShort: 'Tell us what you want to create, improve, or automate.',
      emailLabel: 'Email',
      locationLabel: 'Location',
      responseLabel: 'Response time',
      whatYouGet: 'What you get when you send this'
    },
    contactForm: {
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'name@company.com',
      company: 'Company',
      companyPlaceholder: 'Company name',
      projectType: 'Project type',
      projectTypeSelect: 'Select a type',
      projectTypeOptions: [
        { value: 'Website', label: 'Website' },
        { value: 'Application', label: 'Application' },
        { value: 'AI & Automation', label: 'AI & Automation' },
        { value: 'SaaS', label: 'SaaS' },
        { value: 'Design', label: 'Design' },
        { value: 'Social Media Management', label: 'Social Media Management' },
        { value: 'Integrations', label: 'Integrations' }
      ],
      estimatedBudget: 'Estimated budget',
      estimatedBudgetPlaceholder: 'e.g. $5,000 – $20,000',
      timeline: 'Timeline (optional)',
      timelinePlaceholder: 'e.g. 6–8 weeks',
      description: 'Project description',
      descriptionPlaceholder: 'Tell us what you want to create, improve, or automate.',
      consent: 'I consent to be contacted about this project inquiry.',
      submit: 'Send Project Inquiry',
      submitting: 'Sending…',
      submitAria: 'Send project inquiry',
      success:
        'Thank you — your inquiry has been sent. One of the partners will reply within two business days. If it is urgent, email us directly at {email}.',
      genericError: 'Please check the highlighted fields and try again.',
      networkError: 'We could not reach the server. Please email us directly at {email}.',
      errors: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email.',
        company: 'Please enter your company.',
        projectType: 'Please select a project type.',
        estimatedBudget: 'Please add an estimated budget.',
        description: 'Please describe your project.',
        consent: 'Consent is required to submit.'
      }
    },
    footer: {
      general: 'General',
      services: 'Services',
      socialMedia: 'Social Media',
      getInTouch: 'Get in touch with us',
      allRights: 'All rights reserved.',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy'
    },
    pages: {
      about: {
        eyebrow: 'About',
        meta: company.tagline,
        title: 'Built by Three Minds That Believe Better Products Come From Better Collaboration.',
        description:
          'ParallelMinds combines technical experience, creative thinking, and business understanding to build digital products with purpose.',
        metaTitle: 'About Our Digital Agency',
        metaDescription:
          'ParallelMinds is a digital product agency founded by three partners covering strategy, design, and engineering. Based in Ferizaj, Kosovo, working remotely across Europe.',
        partnersLabel: 'The Partners',
        foundersCount: '03 Founders',
        foundersTitle: 'Three Partners, Three Ways of Seeing the Same Problem.',
        foundersParagraph:
          'ParallelMinds was founded by three partners who each own a discipline end to end. Nothing is handed to a junior after the pitch, and no decision gets made without someone in the room who has to live with the consequences of it.'
      },
      services: {
        eyebrow: 'Services',
        title: 'Everything Needed to Take a Product From Idea to Live.',
        description:
          'Disciplines that work as one team — from design and engineering through to the content that keeps you visible after launch. Most engagements combine several of them, and you do not have to know which ones before we talk.',
        metaTitle: 'Web, App, AI & SaaS Development Services',
        metaDescription:
          'Our digital agency services: web design and development, web and mobile applications, AI and automation, SaaS product development, UI/UX design, and system integrations.',
        disciplines: 'Disciplines'
      },
      work: {
        eyebrow: 'Work',
        meta: 'Client Projects & Concepts',
        title: 'Work, Labelled Honestly.',
        description:
          'Client projects we have designed, built, and shipped, shown next to concept projects built in-house. Each one is labelled for what it is — we are not going to inflate a client list.',
        metaTitle: 'Our Work — Client Projects & Concepts',
        metaDescription:
          'Client websites and internal platforms we have delivered, alongside concept projects built in-house — each one labelled for exactly what it is.'
      },
      contact: {
        eyebrow: 'Contact',
        meta: company.hours,
        title: 'Have an Idea? Let’s Build It Together.',
        description:
          'Tell us what you want to create, improve, or automate. We’ll come back with the path we would take, what it involves, and what it would cost.',
        metaTitle: 'Contact Our Digital Agency',
        metaDescription:
          'Tell us what you want to build, improve, or automate. You get a reply within two business days and a written plan with scope and cost before anything is invoiced.'
      },
      privacy: {
        eyebrow: 'Legal',
        meta: 'Privacy',
        legal: 'Privacy',
        title: 'Privacy Policy',
        description:
          'What we collect when you contact us, why we hold it, and how to have it removed. Plain language, no dark patterns.',
        metaTitle: 'Privacy Policy',
        metaDescription:
          'How ParallelMinds collects, uses, and protects information submitted through this website.',
        sections: [
          {
            heading: 'Information we collect',
            body: 'We collect only what you choose to send us. When you submit the project inquiry form, that is your name, email address, company name, project type, estimated budget, project description, and any timeline you provide. If you email us directly, we hold the contents of that message. We do not buy contact data and we do not collect special categories of personal data.'
          },
          {
            heading: 'How we use it',
            body: 'Your information is used for one purpose: to respond to your enquiry, scope the work, and communicate with you about a possible or ongoing engagement. The legal basis is your consent when you submit the form, and our legitimate interest in replying to business enquiries. We do not sell your data, and we do not share it with advertisers.'
          },
          {
            heading: 'Retention and sharing',
            body: 'Enquiry data is kept only as long as it is useful for the conversation it started, and for our own records of work quoted. Where we use third-party providers for hosting and email delivery, those providers process data on our behalf under their own agreements. We do not transfer your data to anyone else without telling you first.'
          },
          {
            heading: 'Cookies and analytics',
            body: 'This website does not use advertising cookies or cross-site tracking. To understand which pages are useful, we count page views with Vercel Web Analytics, a service of our hosting provider Vercel. It stores nothing on your device and does not identify you; it records only aggregated data such as the page visited, the referring website, country, browser, operating system and device type.'
          },
          {
            heading: 'Your rights',
            body: 'You can ask us at any time what information we hold about you, request a correction, or ask us to delete it. Send the request to the email address below and we will action it and confirm in writing. If you believe we have handled your data improperly, you are entitled to raise it with your local data protection authority.'
          },
          {
            heading: 'Contact',
            body: 'Questions about this policy, or any request relating to your data, can be sent to {email}. We reply within two business days.'
          }
        ]
      },
      terms: {
        eyebrow: 'Legal',
        meta: 'Terms',
        legal: 'Terms',
        title: 'Terms of Service',
        description:
          'The terms that apply to using this website, and the principles that apply once we work together.',
        metaTitle: 'Terms of Service',
        metaDescription: 'The terms that apply to use of the ParallelMinds website and to engagements with us.',
        sections: [
          {
            heading: 'Use of this site',
            body: 'You are welcome to read, share, and reference this website. You may not copy its design or content to present as your own, attempt to disrupt the service, or use it to send unsolicited commercial messages through our contact form.'
          },
          {
            heading: 'Intellectual property',
            body: 'The branding, copy, and visual system of this website belong to {companyName}. Work produced under a client engagement is different: on full payment, ownership of the code, designs, and assets we produce for you transfers to you, along with the accounts and repositories they live in.'
          },
          {
            heading: 'Engagements and quotes',
            body: 'Nothing on this website is a binding offer. Descriptions of services, engagement models, and timelines are indicative. Scope, deliverables, price, and schedule are agreed in a written proposal and contract for each engagement, and only that signed document governs the work.'
          },
          {
            heading: 'Confidentiality',
            body: 'Anything you share with us while discussing a project is treated as confidential, whether or not an agreement is signed. We will not publish your name, your business details, or any results from our work together without your explicit written permission.'
          },
          {
            heading: 'Liability',
            body: 'We deliver work with reasonable skill and care, and we stand behind what we build. To the extent permitted by law, our liability arising from an engagement is limited to the fees paid for that engagement. We are not liable for indirect or consequential losses. Nothing here limits liability that cannot lawfully be limited.'
          },
          {
            heading: 'Governing law and contact',
            body: 'These terms are governed by the laws of Kosovo, and disputes fall to the courts of that jurisdiction unless a signed engagement contract states otherwise. Questions about these terms can be sent to {email}.'
          }
        ]
      }
    },
    workDetail: {
      overview: 'Overview',
      conceptNoteLabel: 'Why there are no metrics here',
      conceptNote:
        'This is a concept project built in-house, so there are no client results to report — and we are not going to invent any. It is here to show how we approach product thinking, structure, and craft. Real engagement outcomes will be published only once a client agrees to share them.',
      deliveredNoteLabel: 'About the numbers',
      deliveredNote:
        'This is delivered client work. We publish performance and business results only when the client agrees to share them, so what you see here is the scope and the build — not invented statistics.',
      industry: 'Industry',
      year: 'Year',
      services: 'Services',
      technology: 'Technology',
      visitSite: 'Visit the live site',
      screenshots: {
        home: 'The {title} homepage on a desktop screen',
        mobile: 'The {title} homepage on a phone',
        inner: 'An inner page of the {title} site'
      },
      startSimilar: 'Start a similar project',
      nextProject: 'Next project',
      serviceEyebrow: 'Service'
    },
    serviceDetail: {
      eyebrow: 'Service',
      whatWeDeliver: 'What we deliver',
      howItRuns: 'How the engagement runs',
      scopeNote: 'Scope note',
      scopeNoteBody:
        'Deliverables here describe how we typically work. Exact scope, timeline, and pricing are agreed per engagement.',
      startProject: 'Start a project',
      otherServices: 'Other services'
    },
    notFound: {
      error: 'Error 404',
      title: 'This Page Doesn’t Exist.',
      paragraph:
        'The link may be out of date, or the page may have moved. Everything else is still where you left it.',
      backHome: 'Back to home',
      getInTouch: 'Get in touch'
    },
    metadata: {
      homeTitle: 'Digital Product Agency for Web, Apps & AI Automation',
      homeDescription:
        'ParallelMinds is a digital agency building websites, web and mobile apps, SaaS products, and AI automation. Strategy, design, and engineering in one team — with a written plan and fixed scope before you commit.'
    }
  }
}

export default en
