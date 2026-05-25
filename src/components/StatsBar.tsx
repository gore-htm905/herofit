'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const stats = [
  { label: 'CLASSES', value: 42, suffix: '' },
  { label: 'COACHES', value: 9, suffix: '' },
  { label: 'CAPACITY', value: 87, suffix: '%' },
  { label: 'YEARS', value: 12, suffix: '' },
  { label: 'SQ FT', value: 15000, suffix: '', prefix: true },
]

export default function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null)
  const countersRef = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((stat, i) => {
        const el = countersRef.current[i]
        if (!el) return

        const target = stat.value

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              el,
              { textContent: '0' },
              {
                textContent: target,
                duration: 1.8,
                ease: 'power2.out',
                snap: { textContent: 1 },
                onUpdate: () => {
                  const val = parseInt(el.textContent || '0')
                  el.textContent = stat.prefix ? `${val.toLocaleString()}+` : `${val}${stat.suffix}`
                },
              }
            )
          },
          once: true,
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="w-full py-20 bg-void border-t border-b border-ghost"
    >
      <div className="max-w-6xl mx-auto px-6">
        <p className="font-display text-xs text-muted uppercase tracking-[0.15em] mb-10 text-center">
          BY THE NUMBERS
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <span
                ref={(el) => { countersRef.current[i] = el }}
                className="font-display font-bold text-4xl md:text-5xl text-white"
              >
                0
              </span>
              <p className="font-body text-[11px] text-muted uppercase tracking-[0.12em] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
