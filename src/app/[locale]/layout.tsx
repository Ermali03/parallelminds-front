import type { Metadata } from 'next'
import { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { Analytics } from '@vercel/analytics/next'
import { Inter_Tight, JetBrains_Mono } from 'next/font/google'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import '@/app/globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MotionRoot from '@/components/motion/MotionRoot'
import JsonLd from '@/components/seo/JsonLd'
import { company } from '@/config/site'
import { routing, type Locale } from '@/i18n/routing'
import { getContent } from '@/i18n/content'
import { baseUrl, canonical, organizationJsonLd, websiteJsonLd } from '@/lib/seo'

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter-tight',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Helvetica Neue', 'Arial', 'sans-serif']
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

const ogLocale: Record<Locale, string> = { en: 'en_US', de: 'de_DE', sq: 'sq_AL' }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = getContent(locale)
  const title = `${company.shortName} — ${t.ui.metadata.homeTitle}`

  return {
    title: {
      default: title,
      template: `%s | ${company.shortName}`
    },
    description: t.company.seoDescription,
    metadataBase: new URL(baseUrl),
    applicationName: company.name,
    authors: [{ name: company.name, url: baseUrl }],
    creator: company.name,
    publisher: company.name,
    keywords: company.keywords,
    alternates: canonical('/', locale),
    category: 'Technology',
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
    formatDetection: { email: false, address: false, telephone: false },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1
      }
    },
    openGraph: {
      type: 'website',
      siteName: company.name,
      title,
      description: t.company.seoDescription,
      url: locale === routing.defaultLocale ? baseUrl : `${baseUrl}/${locale}`,
      locale: ogLocale[(locale as Locale) in ogLocale ? (locale as Locale) : 'en']
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: t.company.seoDescription
    }
  }
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  setRequestLocale(locale)
  const t = getContent(locale)

  // `data-scroll-behavior` tells Next.js to jump, not glide, to the top on route
  // changes; in-page anchor links keep the smooth scroll.
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-paper text-ink antialiased">
        <NextIntlClientProvider messages={{}}>
          <MotionRoot>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:text-sm focus:text-white"
            >
              {t.ui.skipToContent}
            </a>
            <Navbar nav={t.nav} cta={t.ui.nav.cta} switcherLabel={t.ui.languageSwitcher.label} />
            <main id="main">{children}</main>
            <Footer />
          </MotionRoot>
        </NextIntlClientProvider>
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <Analytics />
      </body>
    </html>
  )
}
