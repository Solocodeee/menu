import RevealSection from '@/components/ui/RevealSection'

const offers = [
  {
    tag: 'Breakfast Sharing',
    title: 'Fteer Meshaltet for Two',
    desc: 'Complete fiteer pie with old cheese, honey and cream — perfect for sunrise on the Nile.',
    price: '385 L.E',
  },
  {
    tag: "Chef's Pick",
    title: 'Surf & Turf Set',
    desc: 'Grilled beef fillet & jumbo shrimp with pesto pasta. A Le Gourmet classic.',
    price: '1099 L.E',
  },
  {
    tag: 'Family Combo',
    title: 'Stage Combo Platter',
    desc: '3 chicken strips, 3 mozzarella sticks, 3 shrimp, nachos & 2 sauces of your choice.',
    price: '364 L.E',
  },
]

export default function OffersGrid() {
  return (
    <RevealSection>
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Special</span>
          <h2 className="section-title">This Week at Stage</h2>
        </div>
        <div className="offers-grid">
          {offers.map((o) => (
            <div className="offer-card" key={o.title}>
              <span className="offer-tag">{o.tag}</span>
              <h3>{o.title}</h3>
              <p>{o.desc}</p>
              <div className="offer-price">{o.price}</div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
