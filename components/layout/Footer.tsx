import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">
          <div>
            <div className="foot-brand">STAGE</div>
            <p className="foot-tag">Premium Restaurant &amp; Café — Nile view dining in Cairo. Best quality, warm hospitality and unforgettable evenings.</p>
            <div className="socials">
              <a href="https://www.facebook.com/StageNileResturant" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
              <a href="https://www.instagram.com/Stage.ElNile" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◯</a>
              <a href="https://wa.me/201016030207" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">✆</a>
            </div>
          </div>
          <div className="foot-col">
            <h4>Explore</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/menu">Menu</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Visit</h4>
            <ul>
              <li>Nile Corniche</li>
              <li>Cairo, Egypt</li>
              <li><a href="https://maps.google.com/?q=StageElNile" target="_blank" rel="noopener noreferrer">View on Map</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Hours</h4>
            <ul>
              <li>Daily · 09:00 — 02:00</li>
              <li>For Reservation:</li>
              <li><a href="tel:+201016030207">+20 101 6030 207</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">© {year} Stage Restaurant &amp; Café. All rights reserved.</div>
      </div>
    </footer>
  )
}
