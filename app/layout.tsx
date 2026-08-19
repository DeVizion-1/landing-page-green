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
  title: 'Free Website Security Scan | Find Issues in 24 Hours — Devizion',
  description:
    'Is your website slow, broken, or unsafe? Get a free 1-page security and speed report in 24 hours. No cost, no obligation. Trusted by 40+ local businesses.',
  applicationName: 'Devizion',
  keywords: [
    'free website security scan',
    'website security audit',
    'website speed test',
    'mobile friendly check',
    'small business website fixes',
  ],
  openGraph: {
    title: 'Free Website Security Scan — Results in 24 Hours',
    description:
      'We check your speed, your phone view, and your security gaps, then show you exactly what to fix. Free 1-page report.',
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
