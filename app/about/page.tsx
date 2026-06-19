import type { Metadata } from 'next'
import StorySection from '@/components/about/StorySection'
import MissionVision from '@/components/about/MissionVision'
import TeamSection from '@/components/about/TeamSection'
import StatsSection from '@/components/about/StatsSection'
import Timeline from '@/components/about/Timeline'
import ReservationBanner from '@/components/home/ReservationBanner'

export const metadata: Metadata = {
  title: 'About Stage Restaurant & Café — Our Story',
  description: 'Discover the story, mission and team behind Stage Restaurant & Café — premium Nile-view dining in Cairo.',
}

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <h1>OUR STORY</h1>
        <p>&ldquo;Best quality with Nile view&rdquo; — a promise carried in every plate, every evening, every sunset.</p>
      </section>

      <StorySection />
      <MissionVision />
      <TeamSection />
      <StatsSection />
      <Timeline />

      <ReservationBanner
        eyebrow="Experience Stage"
        title="Join Us on the Nile"
        text="Book your table now and be part of our story."
        cta="Reserve a Table →"
        href="/contact"
      />
    </>
  )
}
