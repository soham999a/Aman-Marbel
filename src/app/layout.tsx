import type { Metadata } from 'next'
import { Playfair_Display, Manrope, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body-m',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-data-bold',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Aman Marble | Global Luxury Stone Exporters Since 1980',
  description:
    'India\'s most trusted marble exporter since 1980. FIEO registered. Premium Makrana marble, granite, and natural stone for global architecture.',
  keywords: [
    'Makrana marble',
    'Indian marble exporter',
    'Aman Marble Industries',
    'Aman Enterprises',
    'marble supplier',
    'natural stone export',
    'FIEO registered',
    'Rajasthan marble',
  ],
  openGraph: {
    title: 'Aman Marble | Global Luxury Stone Exporters',
    description: 'From the Earth of Makrana – to the World\'s Finest Architecture.',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${playfair.variable} ${manrope.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-on-surface font-body-m antialiased selection:bg-tertiary selection:text-on-tertiary">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
