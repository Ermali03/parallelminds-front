import { defineRouting } from 'next-intl/routing'

/**
 * URL strategy: the default locale (English) has no prefix, the others do.
 *   /services       → English
 *   /de/services    → German
 *   /sq/services    → Albanian
 */
export const routing = defineRouting({
  locales: ['en', 'de', 'sq'],
  defaultLocale: 'en',
  localePrefix: 'as-needed'
})

export type Locale = (typeof routing.locales)[number]

/** Presentation metadata for the language switcher. Flags are emoji so no assets are needed. */
export const localeMeta: Record<Locale, { label: string; short: string; flag: string; htmlLang: string }> = {
  en: { label: 'English', short: 'EN', flag: '🇬🇧', htmlLang: 'en' },
  de: { label: 'Deutsch', short: 'DE', flag: '🇩🇪', htmlLang: 'de' },
  sq: { label: 'Shqip', short: 'SQ', flag: '🇦🇱', htmlLang: 'sq' }
}
