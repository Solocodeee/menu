import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
// import Loader from '@/components/ui/Loader'
import BackToTop from '@/components/ui/BackToTop'

export const metadata: Metadata = {
  metadataBase: new URL('https://stage-restaurant.com'),
  title: {
    default: 'Stage Restaurant & Café — Premium Nile View Dining in Cairo',
    template: '%s | Stage Restaurant & Café',
  },
  description:
    'Stage Restaurant & Café — premium dining and lounge with breathtaking Nile views, world-class cuisine and warm Egyptian hospitality.',
  keywords: [
    'Stage Restaurant',
    'Nile view restaurant Cairo',
    'Stage Café',
    'fine dining Cairo',
    'Egyptian restaurant',
    'Nile Corniche dining',
    'Le Gourmet Cairo',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://stage-restaurant.com',
    siteName: 'Stage Restaurant & Café',
    title: 'Stage Restaurant & Café — Premium Nile View Dining in Cairo',
    description: "An elegant Nile-side escape — where cinematic ambience, warm golden light and refined cuisine meet on the river's edge.",
    images: [
      {
        url: '/assets/images/489991148_979136011084206_335363016773154783_n.jpg',
        width: 1200,
        height: 630,
        alt: 'Stage Restaurant & Café — Nile View Dining',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stage Restaurant & Café — Premium Nile View Dining in Cairo',
    description: "An elegant Nile-side escape — where cinematic ambience, warm golden light and refined cuisine meet on the river's edge.",
    images: ['/assets/images/489991148_979136011084206_335363016773154783_n.jpg'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/logo/logo.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=Cairo:wght@300;400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* <Loader /> */}
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  )
}
