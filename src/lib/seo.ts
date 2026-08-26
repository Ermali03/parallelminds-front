import type { Metadata } from 'next'
import type { Faq, Service } from '@/types/site'
import { company, faqs, services, socialLinks } from '@/config/site'
import { routing } from '@/i18n/routing'

export const baseUrl = company.url.replace(/\/$/, '')

/**
 * Builds an absolute URL for a path in a given locale. The default locale has
 * no prefix (`/services`); other locales are prefixed (`/de/services`).
 */
export function absoluteUrl(path: string, locale: string = routing.defaultLocale): string {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
  const combined = `${prefix}${path === '/' ? '' : path}`
  return combined ? `${baseUrl}${combined}` : baseUrl
}

/**
 * Canonical URL for the active locale plus `hreflang` alternates for every
 * locale, so search engines index each language version correctly.
 */
export function canonical(path: string, locale: string = routing.defaultLocale): Metadata['alternates'] {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, absoluteUrl(path, l)])
  ) as Record<string, string>

  return {
    canonical: absoluteUrl(path, locale),
    languages: {
      ...languages,
      'x-default': absoluteUrl(path, routing.defaultLocale)
    }
  }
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

export function serviceJsonLd(service: Service, locale?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    url: absoluteUrl(`/services/${service.slug}`, locale),
    serviceType: service.title,
    provider: { '@id': organizationId },
    areaServed: company.serviceAreas.map((name) => ({ '@type': 'Place', name }))
  }
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[], locale?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path, locale)
    }))
  }
}
