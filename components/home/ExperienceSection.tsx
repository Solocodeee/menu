import Image from 'next/image'
import RevealSection from '@/components/ui/RevealSection'

export default function ExperienceSection() {
  return (
    <>
      <RevealSection>
        <div className="container">
          <div className="experience">
            <div className="experience-img">
              <Image
                src="/assets/images/572363452_1147033834294422_1533075013400742824_n.jpg"
                alt="Restaurant atmosphere"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 800px) 100vw, 50vw"
              />
            </div>
            <div className="experience-text">
              <span className="section-eyebrow">The Experience</span>
              <h2>Where the Nile<br />becomes the table.</h2>
              <p>Stage is more than a restaurant — it&apos;s a stage where Cairo nights unfold. Soft lights mirror the river, the breeze carries the scent of grilled spices, and every plate is a small celebration.</p>
              <p className="accent">&ldquo;A place where every evening feels like the city&apos;s best-kept secret.&rdquo;</p>
              <p>Indoor and outdoor seating, intimate corners for two, and lively tables for the whole family — all wrapped in the timeless glow of the Nile.</p>
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection style={{ background: 'linear-gradient(180deg,#0a0a0a,#0e0e0e,#0a0a0a)' }}>
        <div className="container">
          <div className="experience">
            <div className="experience-img" style={{ direction: 'ltr' }}>
              <Image
                src="/assets/images/588600747_1167480902249715_611424980206758168_n.jpg"
                alt="Nile lifestyle"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 800px) 100vw, 50vw"
              />
            </div>
            <div className="experience-text" style={{ direction: 'ltr' }}>
              <span className="section-eyebrow">Nile Lifestyle</span>
              <h2>Slow evenings.<br />Warm conversations.</h2>
              <p>Sip aromatic Turkish coffee while the sunset paints the river gold. Share a fresh fruit cocktail under string lights. Stage is the Cairo you&apos;ve been looking for.</p>
              <p className="accent">&ldquo;Best quality with Nile view.&rdquo;</p>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  )
}
