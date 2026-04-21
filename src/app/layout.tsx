import type { Metadata } from 'next'
import { Fraunces, DM_Sans } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.yourknowledgebuddy.com'),
  title: {
    default: 'Your Knowledge Buddy — Sponsored Job & Immigration Coaching',
    template: '%s | Your Knowledge Buddy',
  },
  description:
    'Sponsored job & immigration coaching for UK, Canada & Australia. Sarika & Adi help international professionals navigate visa routes, find sponsored employers, and land offers faster.',
  keywords: [
    'sponsored job UK',
    'immigration coaching',
    'skilled worker visa',
    'Canada immigration',
    'Australia immigration',
    'job search abroad',
    'visa coaching',
  ],
  authors: [{ name: 'Your Knowledge Buddy' }],
  creator: 'Your Knowledge Buddy',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://www.yourknowledgebuddy.com',
    siteName: 'Your Knowledge Buddy',
    title: 'Your Knowledge Buddy — Sponsored Job & Immigration Coaching',
    description:
      'Get a sponsored job abroad without getting stuck. Immigration & career coaching for UK, Canada, and Australia.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Your Knowledge Buddy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Knowledge Buddy — Sponsored Job & Immigration Coaching',
    description:
      'Get a sponsored job abroad without getting stuck. Immigration & career coaching for UK, Canada, and Australia.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.yourknowledgebuddy.com',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="bg-navy text-cream font-body antialiased">
        {children}
      </body>
    </html>
  )
}
