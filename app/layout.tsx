import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { site } from '@/data/site'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  keywords: ['cafe', 'coffee', 'mumbai', 'bandra', 'food', 'beverages'],
  authors: [{ name: site.name }],
  openGraph: {
    title: site.name,
    description: site.description,
    type: 'website',
    locale: 'en_IN',
    siteName: site.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded z-50">
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": site.name,
              "description": site.description,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": site.address.line,
                "addressLocality": site.address.city,
                "postalCode": site.address.pin,
                "addressCountry": "IN"
              },
              "telephone": site.phone,
              "servesCuisine": "Cafe",
              "hasMenu": "https://example.com/#menu",
              "openingHours": [
                "Mo-Th 08:00-22:00",
                "Fr-Sa 08:00-23:00",
                "Su 09:00-21:00"
              ]
            })
          }}
        />
      </body>
    </html>
  )
}
