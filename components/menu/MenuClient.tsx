'use client'

import { useState, useMemo, useCallback } from 'react'
import Image from 'next/image'
import type { MenuItem } from '@/types/menu'

interface Props {
  data: MenuItem[]
  categories: string[]
}

export default function MenuClient({ data, categories }: Props) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [popupOpen, setPopupOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    return data.filter((item) => {
      const matchCat = activeCategory === 'All' || item.cat === activeCategory
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.ar || '').includes(q) ||
        (item.desc || '').toLowerCase().includes(q)
      return matchCat && matchQ
    })
  }, [data, activeCategory, query])

  const selectCategory = useCallback((cat: string) => {
    setActiveCategory(cat)
    setPopupOpen(false)
  }, [])

  const allCats = ['All', ...categories]

  return (
    <>
      {/* Controls bar */}
      <div className="menu-controls">
        <div className="container">
          <div className="top-controls">
            <div className="menu-search">
              <input
                id="menuSearch"
                type="search"
                placeholder="Search dishes, drinks, or Arabic name..."
                aria-label="Search menu"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button
              className="menu-toggle"
              aria-label="Open category menu"
              aria-expanded={popupOpen}
              onClick={() => setPopupOpen((v) => !v)}
            >
              ☰ Menu
            </button>
          </div>

          {/* Desktop tabs */}
          <div className="menu-tabs" role="tablist" aria-label="Menu categories">
            {allCats.map((cat) => (
              <button
                key={cat}
                className={`tab${activeCategory === cat ? ' active' : ''}`}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => selectCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile popup */}
      <div
        className={`tabs-popup${popupOpen ? ' show' : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget) setPopupOpen(false) }}
        aria-modal="true"
        role="dialog"
        aria-label="Category menu"
      >
        <div className="popup-content">
          {allCats.map((cat) => (
            <button
              key={cat}
              className={`tab${activeCategory === cat ? ' active' : ''}`}
              onClick={() => selectCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="menu-grid" id="menuGrid" aria-live="polite">
            {filtered.length === 0 ? (
              <div className="menu-empty">
                <h3>No dishes found</h3>
                <p>Try another search or category.</p>
              </div>
            ) : (
              filtered.map((item, i) => (
                <article
                  className="menu-item"
                  key={`${item.name}-${i}`}
                  style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
                >
                  <div className="menu-item-img">
                    {item.badge && <span className="dish-badge">{item.badge}</span>}
                    <Image
                      src={`/assets/images/${item.img || 'restaurant-scene.jpg'}`}
                      alt={item.name}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                    />
                  </div>
                  <div className="menu-item-body">
                    <span className="dish-cat">{item.cat}</span>
                    <h3 className="dish-name">{item.name}</h3>
                    {item.ar && <div className="dish-ar">{item.ar}</div>}
                    {item.desc && <p className="dish-desc">{item.desc}</p>}
                    <div className="dish-foot">
                      <span className="dish-price">{item.price}<small>L.E</small></span>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  )
}
