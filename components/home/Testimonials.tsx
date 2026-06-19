import RevealSection from '@/components/ui/RevealSection'

const testimonials = [
  {
    text: "The Nile view at sunset is unmatched. The Stage Burger is now a family ritual. We came once and we keep coming back.",
    name: 'Yasmin H.',
    meta: 'Cairo',
  },
  {
    text: 'Le Gourmet menu is genuinely Awwwards-level food. Surf & Turf was perfection. Service felt like fine dining.',
    name: 'Omar K.',
    meta: 'Food Critic',
  },
  {
    text: 'Booked a birthday dinner — the staff went above and beyond. The cocktails, the lights, the river — pure magic.',
    name: 'Mariam A.',
    meta: 'Visitor',
  },
]

export default function Testimonials() {
  return (
    <RevealSection>
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Guests</span>
          <h2 className="section-title">What Our Guests Say</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <div className="testimonial" key={t.name}>
              <div className="stars" aria-label="5 stars">★★★★★</div>
              <p>{t.text}</p>
              <div className="t-name">{t.name}</div>
              <div className="t-meta">{t.meta}</div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
