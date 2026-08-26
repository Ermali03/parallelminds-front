import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { absoluteUrl, baseUrl } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  // Disallow the legal pages in every locale (default locale has no prefix).
  const disallow = routing.locales.flatMap((locale) => {
    const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
    return [`${prefix}/privacy`, `${prefix}/terms`]
  })

  return {
    rules: { userAgent: '*', allow: '/', disallow },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: baseUrl
  }
}
