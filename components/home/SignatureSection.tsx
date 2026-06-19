import RevealSection from '@/components/ui/RevealSection'
import SignatureSlider from '@/components/ui/SignatureSlider'

export default function SignatureSection() {
  return (
    <RevealSection className="signature">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Le Gourmet</span>
          <h2 className="section-title">Signature Creations</h2>
          <p className="section-sub">Hand-picked by our chef — the dishes that define Stage.</p>
        </div>
        <SignatureSlider />
      </div>
    </RevealSection>
  )
}
