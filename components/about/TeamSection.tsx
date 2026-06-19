import RevealSection from '@/components/ui/RevealSection'

const chefs = [
  { initial: 'A', name: 'Chef Ahmed', role: 'Executive Chef', bio: 'Master of Egyptian grills and Mediterranean classics. 20+ years on the line.' },
  { initial: 'M', name: 'Chef Mostafa', role: 'Pasta & Pizza', bio: 'Crafts every Napolitan pizza dough in-house with imported flour.' },
  { initial: 'S', name: 'Chef Sara', role: 'Pastry & Desserts', bio: 'The artist behind our waffles, crepes and signature Molten Cake.' },
  { initial: 'H', name: 'Chef Hossam', role: 'Le Gourmet', bio: 'Specialist in fine dining, seafood and Surf & Turf masterpieces.' },
]

export default function TeamSection() {
  return (
    <RevealSection>
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Our Team</span>
          <h2 className="section-title">The Chefs Behind the Stage</h2>
        </div>
        <div className="team">
          {chefs.map((chef) => (
            <div className="chef" key={chef.name}>
              <div className="chef-avatar" aria-hidden="true">{chef.initial}</div>
              <h4>{chef.name}</h4>
              <div className="role">{chef.role}</div>
              <p>{chef.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
