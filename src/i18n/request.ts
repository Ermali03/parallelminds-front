import { getRequestConfig } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { routing } from './routing'

/**
 * Resolves the active locale for each request. We keep our translated content
 * in typed TS modules (see `src/i18n/content`), so no message catalog is
 * returned here — components read content through `getContent(locale)`.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale
  // Translated content is served via `getContent(locale)`, so no message
  // catalog is used — an empty object satisfies next-intl's message lookup.
  return { locale, messages: {} }
})
