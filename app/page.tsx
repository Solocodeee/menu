import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import FeaturedDishes from '@/components/home/FeaturedDishes'
import SignatureSection from '@/components/home/SignatureSection'
import WhyUs from '@/components/home/WhyUs'
import ExperienceSection from '@/components/home/ExperienceSection'
import OffersGrid from '@/components/home/OffersGrid'
import Testimonials from '@/components/home/Testimonials'
import Gallery from '@/components/home/Gallery'
import ReservationBanner from '@/components/home/ReservationBanner'

export const metadata: Metadata = {
  title: 'Stage Restaurant & Café — Premium Nile View Dining in Cairo',
  description: 'Stage Restaurant & Café — premium dining and lounge with breathtaking Nile views, world-class cuisine and warm Egyptian hospitality.',
}

// JSON-LD structured data
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Stage Restaurant & Café',
  description: 'Premium Nile view dining in Cairo, Egypt.',
  url: 'https://stage-restaurant.com',
  telephone: '+201016030207',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Nile Corniche',
    addressLocality: 'Cairo',
    addressCountry: 'EG',
  },
  openingHours: 'Mo-Su 09:00-02:00',
  servesCuisine: ['Egyptian', 'Mediterranean', 'International'],
  priceRange: '$$',
  sameAs: [
    'https://www.facebook.com/StageNileResturant',
    'https://www.instagram.com/Stage.ElNile',
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <FeaturedDishes />
      <SignatureSection />
      <WhyUs />
      <ExperienceSection />
      <OffersGrid />
      <Testimonials />
      <Gallery />
      <ReservationBanner
        eyebrow="Reserve Your Table"
        title="Tonight Belongs to You"
        text="Indoor lounges, riverside terraces and private corners — pick your stage and let us take care of the rest."
        cta="Reserve Now →"
        href="/contact"
      />
    </>
  )
}
