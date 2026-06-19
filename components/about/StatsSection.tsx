'use client'
import Counter from '@/components/ui/Counter'

const stats = [
  { count: 220, label: 'Menu Items' },
  { count: 150000, label: 'Happy Guests' },
  { count: 12, label: 'Years of Service' },
  { count: 35, label: 'Team Members' },
]

export default function StatsSection() {
  return (
    <section style={{ background: '#0c0c0c', padding: '110px 0' }}>
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">By the Numbers</span>
          <h2 className="section-title">A Decade on the River</h2>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <Counter key={s.label} end={s.count} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  )
}
