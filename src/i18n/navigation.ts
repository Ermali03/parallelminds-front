import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing'

/**
 * Locale-aware navigation APIs. These replace `next/link` and
 * `next/navigation` so internal hrefs are automatically prefixed with the
 * active locale (English stays unprefixed).
 */
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing)
