import RevealSection from '@/components/ui/RevealSection'

export default function MissionVision() {
  return (
    <RevealSection style={{ background: '#0c0c0c' }}>
      <div className="container">
        <div className="mv-grid">
          <div className="mv-card">
            <h3>Our Mission</h3>
            <p>To craft unforgettable moments around food and the Nile — by serving premium ingredients, thoughtful cooking and warm Egyptian hospitality, every single night.</p>
          </div>
          <div className="mv-card">
            <h3>Our Vision</h3>
            <p>To be Cairo&apos;s most loved Nile-view destination — a stage where families, friends and travellers create memories that linger long after the last plate is cleared.</p>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
