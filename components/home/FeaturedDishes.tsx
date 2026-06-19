import Image from 'next/image'
import RevealSection from '@/components/ui/RevealSection'

const dishes = [
  {
    img: '/assets/images/dish-gourmet.jpg',
    alt: 'Surf & Turf',
    badge: 'CHEF',
    cat: 'Le Gourmet',
    name: 'Surf & Turf',
    desc: 'Grilled beef fillet with jumbo shrimp on pesto pasta.',
    price: '1099',
  },
  {
    img: '/assets/images/dish-sandwich.jpg',
    alt: 'Stage Burger',
    badge: 'SIGNATURE',
    cat: 'Burger',
    name: 'Stage Burger',
    desc: 'Beef with mozzarella sticks, bacon, stage sauce, served with fries, rings & nachos.',
    price: '390',
  },
  {
    img: '/assets/images/dish-salad.jpg',
    alt: 'Burrata Salad',
    badge: undefined,
    cat: 'Salads',
    name: 'Burrata Salad',
    desc: 'Mix greens, crouton bread, roasted almonds & creamy burrata.',
    price: '355',
  },
]

export default function FeaturedDishes() {
  return (
    <RevealSection>
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Featured</span>
          <h2 className="section-title">Tonight&apos;s Specialties</h2>
          <p className="section-sub">A curated taste from our kitchen — crafted with seasonal ingredients and our signature touch.</p>
        </div>
        <div className="featured-grid">
          {dishes.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <div className="dish-img">
                {dish.badge && <span className="dish-badge">{dish.badge}</span>}
                <Image src={dish.img} alt={dish.alt} fill style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 33vw" />
              </div>
              <div className="dish-body">
                <span className="dish-cat">{dish.cat}</span>
                <h3 className="dish-name">{dish.name}</h3>
                <p className="dish-desc">{dish.desc}</p>
                <div className="dish-foot">
                  <span className="dish-price">{dish.price}<small>L.E</small></span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
