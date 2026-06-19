import Link from 'next/link'
import RevealSection from '@/components/ui/RevealSection'

interface Props {
  eyebrow?: string
  title: string
  text?: string
  cta: string
  href: string
  external?: boolean
}

export default function ReservationBanner({ eyebrow = 'Reserve Your Table', title, text, cta, href, external }: Props) {
  return (
    <RevealSection className="reservation-banner">
      <div className="container">
        <span className="section-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        {external ? (
          <a className="btn btn-gold" href={href} target="_blank" rel="noopener noreferrer">{cta}</a>
        ) : (
          <Link className="btn btn-gold" href={href}>{cta}</Link>
        )}
      </div>
    </RevealSection>
  )
}
