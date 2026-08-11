import type { MetadataRoute } from 'next'
import { company, services, workProjects } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = company.url.replace(/\/$/, '')
  const lastModified = new Date()

  const staticPaths = ['/', '/about', '/services', '/work', '/contact', '/privacy', '/terms']

  return [
    ...staticPaths.map((path) => ({ url: `${baseUrl}${path}`, lastModified })),
    ...services.map((s) => ({ url: `${baseUrl}/services/${s.slug}`, lastModified })),
    ...workProjects.map((w) => ({ url: `${baseUrl}/work/${w.slug}`, lastModified }))
  ]
}
