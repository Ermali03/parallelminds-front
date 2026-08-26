import type { Locale } from '@/i18n/routing'
import type { SiteContent } from './types'
import en from './en'
import de from './de'
import sq from './sq'

const content: Record<Locale, SiteContent> = { en, de, sq }

/** Returns the full translated site content for a locale (falls back to English). */
export function getContent(locale: string): SiteContent {
  return content[locale as Locale] ?? en
}

export type { SiteContent } from './types'
