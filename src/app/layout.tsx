import type { Metadata, Viewport } from 'next'
import { Suspense, type ReactNode } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/caveat'
import './globals.css'
import './portfolio.css'
import { site } from '@/content/site'
import { buildMetadata } from '@/lib/metadata'
import { THEME_COLOR_DARK, THEME_COLOR_LIGHT, THEME_SCRIPT } from '@/lib/theme-script'
import { SiteHeader } from '@/components/site-header'
import { PortfolioReader } from '@/components/portfolio-reader'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR_LIGHT },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR_DARK },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: ['Lakshman Bhukya', 'full-stack developer', 'React', 'Next.js', 'Spring Boot', 'MongoDB', 'AtlasMind'],
  icons: {
    icon: [
      { url: '/icons/icon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: { url: '/icons/icon-180.png', sizes: '180x180' },
  },
  formatDetection: { email: false, address: false, telephone: false },
  ...buildMetadata({
    title: `${site.name} | ${site.role}`,
    description: site.description,
    path: '/',
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body suppressHydrationWarning className="bg-page text-fg antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-page focus:px-4 focus:py-2 focus:text-sm focus:text-fg focus:ring-1 focus:ring-line">Skip to content</a>
        <div className="flex min-h-screen w-full flex-col font-[family-name:var(--font-portfolio)]">
          <div className="site-shell relative mx-auto w-full max-w-screen-sm flex-1 px-4 pt-12 pb-20 sm:pt-20">
            <Suspense>
              <SiteHeader name={site.name} role={site.role} reader={<PortfolioReader idPrefix="overlay-reader" />} />
            </Suspense>
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}



