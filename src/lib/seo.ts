import type { Metadata } from 'next'
import type { Faq, Service } from '@/types/site'
import { company, faqs, services, socialLinks } from '@/config/site'

export const baseUrl = company.url.replace(/\/$/, '')

export function absoluteUrl(path: string): string {
  return path === '/' ? baseUrl : `${baseUrl}${path}`
}

export function canonical(path: string): Metadata['alternates'] {
  return { canonical: absoluteUrl(path) }
}

const organizationId = `${baseUrl}/#organization`

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': organizationId,
  name: company.name,
  alternateName: company.shortName,
  url: baseUrl,
  logo: absoluteUrl('/logo/logo.svg'),
  image: absoluteUrl('/logo/logo.svg'),
  description: company.seoDescription,
  slogan: company.tagline,
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: company.address.locality,
    postalCode: company.address.postalCode,
    addressCountry: company.address.countryCode
  },
  areaServed: company.serviceAreas.map((name) => ({ '@type': 'Place', name })),
  sameAs: socialLinks.map((link) => link.href),
  knowsAbout: company.keywords,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: company.email,
    availableLanguage: ['English', 'Albanian', 'German']
  },
  makesOffer: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: service.title,
      description: service.description,
      url: absoluteUrl(`/services/${service.slug}`)
    }
  }))
}

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${baseUrl}/#website`,
  url: baseUrl,
  name: company.name,
  description: company.seoDescription,
  publisher: { '@id': organizationId },
  inLanguage: 'en'
}

export function faqJsonLd(items: Faq[] = faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer }
    }))
  }
}

export function serviceJsonLd(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    url: absoluteUrl(`/services/${service.slug}`),
    serviceType: service.title,
    provider: { '@id': organizationId },
    areaServed: company.serviceAreas.map((name) => ({ '@type': 'Place', name }))
  }
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path)
    }))
  }
}
