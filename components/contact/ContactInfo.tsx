export default function ContactInfo() {
  return (
    <div className="contact-info">
      <div className="info-item">
        <div className="info-icon" aria-hidden="true">📍</div>
        <div><h4>Address</h4><p>Nile Corniche, Cairo, Egypt</p></div>
      </div>
      <div className="info-item">
        <div className="info-icon" aria-hidden="true">📞</div>
        <div><h4>Phone</h4><p><a href="tel:+201016030207">+20 101 6030 207</a></p></div>
      </div>
      <div className="info-item">
        <div className="info-icon" aria-hidden="true">✆</div>
        <div><h4>WhatsApp</h4><p><a href="https://wa.me/201016030207" target="_blank" rel="noopener noreferrer">+20 101 6030 207</a></p></div>
      </div>
      <div className="info-item">
        <div className="info-icon" aria-hidden="true">⏰</div>
        <div><h4>Working Hours</h4><p>Open Daily · 09:00 — 02:00</p></div>
      </div>
      <div className="info-item">
        <div className="info-icon" aria-hidden="true">f</div>
        <div>
          <h4>Social</h4>
          <p>
            <a href="https://www.facebook.com/StageNileResturant" target="_blank" rel="noopener noreferrer">Facebook</a>
            {' · '}
            <a href="https://www.instagram.com/Stage.ElNile" target="_blank" rel="noopener noreferrer">Instagram</a>
          </p>
        </div>
      </div>
    </div>
  )
}
