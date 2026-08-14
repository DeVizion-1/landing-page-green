import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-mono-brand',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Devizion — Security Audits, Website Fix-Ups & Mobile MVPs',
  description:
    'We build solid foundations, fix real problems, and ship fast. Free quick security scan for your website — clean, organized, and focused on revenue.',
  applicationName: 'Devizion',
  keywords: [
    'website security audit',
    'vulnerability fixes',
    'SEO enhancement',
    'mobile app MVP',
    'website health check',
  ],
  openGraph: {
    title: 'Devizion — Execute first. Refine later.',
    description:
      'Security audits, website health fix-ups, feature additions, and mobile MVPs. Start with a free quick security scan.',
    siteName: 'Devizion',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
