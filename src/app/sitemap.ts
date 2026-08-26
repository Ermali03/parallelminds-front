import type { MetadataRoute } from 'next'
import { services, workProjects } from '@/config/site'
import { routing } from '@/i18n/routing'
import { absoluteUrl } from '@/lib/seo'

type ChangeFrequency = 'weekly' | 'monthly' | 'yearly'

const staticPaths: { path: string; priority: number; changeFrequency: ChangeFrequency }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/work', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' }
  // /privacy and /terms are intentionally excluded (noindex).
]

/** hreflang alternates for one path across every locale. */
function alternates(path: string) {
  return {
    languages: Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(path, l)]))
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const entries: MetadataRoute.Sitemap = []

  const dynamicPaths: { path: string; priority: number; changeFrequency: ChangeFrequency }[] = [
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8, changeFrequency: 'monthly' as const })),
    ...workProjects.map((p) => ({ path: `/work/${p.slug}`, priority: 0.6, changeFrequency: 'monthly' as const }))
  ]

  for (const { path, priority, changeFrequency } of [...staticPaths, ...dynamicPaths]) {
    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(path, locale),
        lastModified,
        changeFrequency,
        priority,
        alternates: alternates(path)
      })
    }
  }

  return entries
}
