import type { MetadataRoute } from 'next'
import { company } from '@/config/site'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = company.url.replace(/\/$/, '')

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${baseUrl}/sitemap.xml`
  }
}
