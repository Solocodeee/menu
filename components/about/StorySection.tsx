import Image from 'next/image'
import RevealSection from '@/components/ui/RevealSection'

export default function StorySection() {
  return (
    <RevealSection>
      <div className="container">
        <div className="story">
          <div className="story-img">
            <Image
              src="/assets/images/580565239_1158897019774770_4712314151954769_n.jpg"
              alt="Stage restaurant interior"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
          <div>
            <span className="section-eyebrow">Since Day One</span>
            <h2>A Stage on the Nile.</h2>
            <p>Stage was born from a simple idea — that Cairo deserves a dining experience as breathtaking as its river. We built a space where chefs perform their craft, where golden light falls on every table, and where guests feel they&apos;ve stepped into the city&apos;s most cinematic evening.</p>
            <p>From Egyptian breakfasts that taste like grandmother&apos;s kitchen to Le Gourmet plates that travel the world on a fork, every dish we serve is the result of years of craft, care and Egyptian hospitality.</p>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
