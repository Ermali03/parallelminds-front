import type { Metadata } from 'next'
import { ReactNode } from 'react'
import { Inter_Tight, JetBrains_Mono } from 'next/font/google'
import '@/app/globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import JsonLd from '@/components/seo/JsonLd'
import { company } from '@/config/site'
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

export const metadata: Metadata = {
  title: {
    default: `${company.shortName} — Digital Product Agency for Web, Apps & AI Automation`,
    template: `%s | ${company.shortName} Digital Agency`
  },
  description: company.seoDescription,
  metadataBase: new URL(baseUrl),
  applicationName: company.name,
  authors: [{ name: company.name, url: baseUrl }],
  creator: company.name,
  publisher: company.name,
  keywords: company.keywords,
  alternates: canonical('/'),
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
    title: `${company.shortName} — Digital Product Agency for Web, Apps & AI Automation`,
    description: company.seoDescription,
    url: baseUrl,
    locale: 'en_US'
  },
  twitter: {
    card: 'summary_large_image',
    title: `${company.shortName} — Digital Product Agency for Web, Apps & AI Automation`,
    description: company.seoDescription
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${interTight.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-paper text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
      </body>
    </html>
  )
}
