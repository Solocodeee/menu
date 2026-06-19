import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <span className="hero-eyebrow">Best Quality · Nile View</span>
        <h1>STAGE<small>Restaurant &amp; Café</small></h1>
        <p className="hero-tagline">An elegant Nile-side escape — where cinematic ambience, warm golden light and refined cuisine meet on the river&apos;s edge.</p>
        <div className="hero-ctas">
          <Link className="btn btn-gold" href="/menu">Explore Menu →</Link>
          <Link className="btn btn-ghost" href="/contact">Reserve a Table</Link>
        </div>
      </div>
      <div className="hero-scroll" aria-hidden="true">Scroll</div>
    </section>
  )
}
