import RevealSection from '@/components/ui/RevealSection'

const reasons = [
  { icon: '★', title: 'Nile View', desc: 'Front-row seats to the river — every table a panorama of light and water.' },
  { icon: '♛', title: 'Premium Cuisine', desc: 'From Egyptian breakfast to Le Gourmet — crafted with the finest ingredients.' },
  { icon: '♨', title: 'Warm Hospitality', desc: 'Old-world Egyptian warmth meets modern service standards.' },
  { icon: '♪', title: 'Cinematic Ambience', desc: 'Golden light, outdoor seating, the rhythm of the city — your evening, elevated.' },
]

export default function WhyUs() {
  return (
    <RevealSection>
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Why Stage</span>
          <h2 className="section-title">An Experience, Not Just a Meal</h2>
        </div>
        <div className="why-grid">
          {reasons.map((r) => (
            <div className="why-card" key={r.title}>
              <div className="why-icon" aria-hidden="true">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
