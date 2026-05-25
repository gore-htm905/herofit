'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const words = ['STRENGTH', 'POWER', 'ENDURANCE', 'VELOCITY']

export default function ParallaxRow() {
  const rowRef = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rowRef.current?.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          if (rowRef.current) {
            gsap.set(rowRef.current, { x: self.progress * -200 })
          }
          if (row2Ref.current) {
            gsap.set(row2Ref.current, { x: self.progress * 200 })
          }
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="w-full py-24 overflow-hidden bg-void">
      <div ref={rowRef} className="flex gap-12 whitespace-nowrap will-change-transform" style={{ transform: 'translateX(0)' }}>
        {[...words, ...words].map((word, i) => (
          <span
            key={`row1-${i}`}
            className="font-display font-bold leading-none select-none"
            style={{
              fontSize: 'clamp(60px,10vw,120px)',
              color: 'transparent',
              WebkitTextStroke: '1px #1E1E26',
            }}
          >
            {word}
          </span>
        ))}
      </div>
      <div ref={row2Ref} className="flex gap-12 whitespace-nowrap will-change-transform mt-4" style={{ transform: 'translateX(0)' }}>
        {[...words, ...words].reverse().map((word, i) => (
          <span
            key={`row2-${i}`}
            className="font-display font-bold leading-none select-none"
            style={{
              fontSize: 'clamp(60px,10vw,120px)',
              color: 'transparent',
              WebkitTextStroke: '1px #1E1E26',
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </section>
  )
}
