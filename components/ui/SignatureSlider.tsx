'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const slides = [
  {
    img: '/assets/images/dish-gourmet.jpg',
    tag: 'Le Gourmet · Chef\'s Selection',
    title: 'Grilled Shrimp & Salmon',
    desc: 'Fresh Norwegian salmon and jumbo shrimp, kissed by the grill, served with creamy spinach sauce and sautéed vegetables.',
    price: '1270 L.E',
  },
  {
    img: '/assets/images/ChatGPT Image May 19, 2026, 07_55_32 PM.png',
    tag: 'Main Dish',
    title: 'Mix Grill Royale',
    desc: 'Kofta, shish & kebab — three classics of Egyptian grill served with our signature mixed rice.',
    price: '595 L.E',
  },
  {
    img: '/assets/images/ChatGPT Image May 19, 2026, 08_10_22 PM.png',
    tag: 'Cocktails',
    title: 'Stage Cocktail VIP',
    desc: 'Avocado, arugula, banana, kiwi, honey & milk — our most-loved signature mocktail.',
    price: '192 — 225 L.E',
  },
]

export default function SignatureSlider() {
  const [current, setCurrent] = useState(0)

  const go = useCallback((n: number) => {
    setCurrent((n + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const id = setInterval(() => go(current + 1), 6000)
    return () => clearInterval(id)
  }, [current, go])

  return (
    <div data-slider>
      <div className="slider">
        <div className="slides" style={{ transform: `translateX(-${current * 100}%)` }}>
          {slides.map((slide, i) => (
            <div className="slide" key={i}>
              <div className="slide-img">
                <Image src={slide.img} alt={slide.title} fill style={{ objectFit: 'cover' }} sizes="50vw" />
              </div>
              <div className="slide-body">
                <span className="slide-tag">{slide.tag}</span>
                <h3 className="slide-title">{slide.title}</h3>
                <p className="slide-desc">{slide.desc}</p>
                <div className="slide-price">{slide.price}</div>
                <Link className="btn btn-gold" href="/menu">View Full Menu</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="slider-arrows">
          <button className="prev" aria-label="Previous slide" onClick={() => go(current - 1)}>‹</button>
          <button className="next" aria-label="Next slide" onClick={() => go(current + 1)}>›</button>
        </div>
      </div>
      <div className="slider-controls">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`slider-dot${i === current ? ' active' : ''}`}
            onClick={() => go(i)}
            role="button"
            aria-label={`Go to slide ${i + 1}`}
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && go(i)}
          />
        ))}
      </div>
    </div>
  )
}
