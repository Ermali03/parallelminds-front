import createMiddleware from 'next-intl/middleware'
import { routing } from '@/i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Run on all pages except API routes, Next internals, the client platform
  // (forwarded in next.config.mjs), and files with an extension (sitemap.xml,
  // robots.txt, images, etc.).
  matcher: '/((?!api|_next|_vercel|tre-g-jat|.*\\..*).*)'
}
