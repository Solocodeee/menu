import RevealSection from '@/components/ui/RevealSection'

const events = [
  { year: '2014', title: 'The Beginning', desc: 'Stage opens its doors on the Nile Corniche.', right: false },
  { year: '2017', title: 'Le Gourmet Menu', desc: 'We introduce our fine dining collection — Surf & Turf is born.', right: true },
  { year: '2020', title: 'Outdoor Terrace', desc: 'Our riverside terrace doubles in size to seat more guests under the stars.', right: false },
  { year: '2024', title: 'A New Chapter', desc: 'A complete kitchen refresh and a brand new café experience.', right: true },
]

export default function Timeline() {
  return (
    <RevealSection>
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Timeline</span>
          <h2 className="section-title">Our Journey</h2>
        </div>
        <div className="timeline">
          {events.map((ev) => (
            <div className={`tl-item${ev.right ? ' right' : ''}`} key={ev.year}>
              {ev.right ? (
                <>
                  <div />
                  <div className="tl-dot" />
                  <div className="tl-card">
                    <div className="tl-year">{ev.year}</div>
                    <h4>{ev.title}</h4>
                    <p>{ev.desc}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="tl-card">
                    <div className="tl-year">{ev.year}</div>
                    <h4>{ev.title}</h4>
                    <p>{ev.desc}</p>
                  </div>
                  <div className="tl-dot" />
                  <div />
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
