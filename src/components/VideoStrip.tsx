'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'

const panels = [
  { id: 'deadlifts', word: 'IRON', bg: 'https://images.unsplash.com/photo-1508215885820-4585e56135c8?w=1200&q=80', num: '01 / 06', sub: 'IRON / WEIGHTS ZONE — Olympic platforms & free weights' },
  { id: 'ropes', word: 'ENDURE', bg: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80', num: '02 / 06', sub: 'ENDURE / CARDIO ZONE — HIIT rigs & performance tracking' },
  { id: 'boxing', word: 'COMBAT', bg: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80', num: '03 / 06', sub: 'COMBAT / FIGHT ZONE — Smart bags & tech flooring' },
  { id: 'cardio', word: 'IGNITE', bg: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=80', num: '04 / 06', sub: 'IGNITE / METABOLIC ZONE — Sprint track & plyo boxes' },
  { id: 'recovery', word: 'RESTORE', bg: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80', num: '05 / 06', sub: 'RESTORE / RECOVERY ZONE — Cryotherapy & compression' },
  { id: 'strength', word: 'FORGE', bg: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=1200&q=80', num: '06 / 06', sub: 'FORGE / STRENGTH ZONE — Power racks & calibrated plates' },
]

export default function VideoStrip() {
  const wrapperRef = useRef<HTMLElement>(null)
  const textRefs = useRef<(SVGTextElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wrapper = wrapperRef.current
      if (!wrapper) return

      panels.forEach((_, i) => {
        const textEl = textRefs.current[i]
        if (!textEl) return

        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(textEl, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.out' })
            } else {
              gsap.set(textEl, { strokeDashoffset: 600 })
            }
          })
        }, { threshold: 0.5 })

        const parent = textEl.closest('.panel-hover')
        if (parent) observer.observe(parent)
      })
    }, wrapperRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={wrapperRef} className="relative w-full overflow-hidden bg-[#030304] py-0">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-6">
        <p className="font-display text-xs text-muted uppercase tracking-[0.2em] text-center">
          WHAT WE TRAIN
        </p>
      </div>

      <div className="strip-track-wrapper w-full overflow-hidden pb-12">
        <div className="strip-track flex w-max animate-[stripMarquee_28s_linear_infinite] hover:[animation-play-state:paused]">
          {[...panels, ...panels].map((panel, i) => (
            <div
              key={`${panel.id}-${i}`}
              className="panel-hover relative h-[85vh] flex-shrink-0 overflow-hidden group"
              style={{ width: '80vw' }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center brightness-[0.3] saturate-[0.6] transition-[filter] duration-500 group-hover:brightness-[0.55]"
                style={{ backgroundImage: `url(${panel.bg})` }}
              />
              <div className="noise-overlay absolute inset-0 pointer-events-none" />

              <svg
                className="absolute bottom-20 left-8 w-[85%] h-auto pointer-events-none"
                viewBox="0 0 400 100"
                preserveAspectRatio="xMinYMid meet"
              >
                <text
                  ref={(el) => { textRefs.current[i % panels.length] = el }}
                  x="0"
                  y="90"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.2"
                  fontFamily="Teko, sans-serif"
                  fontWeight="700"
                  fontSize="clamp(80px,12vw,150px)"
                  strokeDasharray="600"
                  strokeDashoffset="600"
                  style={{ willChange: 'stroke-dashoffset' }}
                >
                  {panel.word}
                </text>
              </svg>

              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <p className="font-body text-[11px] text-muted tracking-[0.12em] text-right">{panel.sub}</p>
              </div>

              <span className="absolute top-8 right-8 font-body text-[11px] text-muted">
                {panel.num}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
