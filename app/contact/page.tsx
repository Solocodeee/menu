import type { Metadata } from 'next'
import RevealSection from '@/components/ui/RevealSection'
import ContactInfo from '@/components/contact/ContactInfo'
import ContactForm from '@/components/contact/ContactForm'
import MapEmbed from '@/components/contact/MapEmbed'
import ReservationBanner from '@/components/home/ReservationBanner'

export const metadata: Metadata = {
  title: 'Contact & Reservations — Stage Restaurant & Café',
  description: 'Reserve your table, contact us, or find directions to Stage Restaurant & Café on the Nile Corniche, Cairo.',
}

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <h1>CONTACT US</h1>
        <p>We&apos;d love to welcome you on the Nile. Reach out, drop by or reserve your evening with us.</p>
      </section>

      <RevealSection>
        <div className="container">
          <div className="contact-grid">
            <ContactInfo />
            <ContactForm />
          </div>
          <MapEmbed />
        </div>
      </RevealSection>

      <ReservationBanner
        eyebrow="Quick Reserve"
        title="Prefer to Call?"
        text="Our team is one tap away on WhatsApp — quick replies, instant confirmation."
        cta="WhatsApp Us →"
        href="https://wa.me/201016030207"
        external
      />
    </>
  )
}
