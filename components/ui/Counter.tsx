'use client'

import { useEffect, useRef, useState } from 'react'

interface Props {
  end: number
  label: string
}

export default function Counter({ end, label }: Props) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.unobserve(el)
      let cur = 0
      const step = Math.max(1, Math.ceil(end / 60))
      const t = setInterval(() => {
        cur += step
        if (cur >= end) { cur = end; clearInterval(t) }
        setCount(cur)
      }, 28)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [end])

  return (
    <div ref={ref}>
      <div className="stat-num">{count.toLocaleString()}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}
