'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const lines = [
  { text: 'MOST GYMS SELL', color: '#7A7A8A' },
  { text: 'MEMBERSHIPS.', color: '#7A7A8A' },
  { text: 'WE BUILD', color: '#F0F0F0' },
  { text: 'ATHLETES.', color: '#84A031' },
]

export default function WhyHeroFitExists() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLDivElement | null)[]>([])
  const bodyRef = useRef<HTMLParagraphElement>(null)
  const statRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current
      if (!section) return

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        scrub: 1,
      })

      if (imageRef.current) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            const scale = 1 + self.progress * 0.06
            imageRef.current!.style.transform = `scale(${scale})`
          },
        })
      }

      lineRefs.current.forEach((el, i) => {
        if (!el) return
        ScrollTrigger.create({
          trigger: section,
          start: `top+=${i * 10}% center`,
          end: `top+=${i * 10 + 30}% center`,
          scrub: 1,
          onUpdate: (self) => {
            const pct = Math.min(self.progress * 100, 100)
            el.style.clipPath = `inset(0 ${100 - pct}% 0 0)`
          },
        })
      })

      if (bodyRef.current) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top+=40% center',
          end: 'top+=70% center',
          scrub: 1,
          onUpdate: (self) => {
            bodyRef.current!.style.opacity = String(self.progress)
            bodyRef.current!.style.transform = `translateY(${(1 - self.progress) * 20}px)`
          },
        })
      }

      if (statRef.current) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top+=60% center',
          end: 'top+=85% center',
          scrub: 1,
          onUpdate: (self) => {
            statRef.current!.style.opacity = String(self.progress)
            statRef.current!.style.transform = `translateY(${(1 - self.progress) * 20}px)`
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden"
      style={{ background: '#030304' }}
    >
      <div className="absolute inset-0 micro-grid pointer-events-none" />

      <div className="absolute inset-0 flex">
        <div className="w-1/2 h-full overflow-hidden">
          <div
            ref={imageRef}
            className="w-full h-full bg-cover bg-center will-change-transform"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80)',
              filter: 'brightness(0.4)',
            }}
          />
        </div>

        <div className="w-1/2 h-full flex items-center relative">
          <div className="px-[80px] py-20 w-full">
            <p className="font-display text-xs text-muted uppercase tracking-[0.2em] mb-6">
              OUR MISSION
            </p>

            <div className="space-y-1 mb-8">
              {lines.map((line, i) => (
                <div
                  key={i}
                  ref={(el) => { lineRefs.current[i] = el }}
                  className="overflow-hidden"
                  style={{ clipPath: 'inset(0 100% 0 0)' }}
                >
                  <h2
                    className="font-display font-bold leading-none"
                    style={{
                      fontSize: 'clamp(36px,5vw,60px)',
                      color: line.color,
                    }}
                  >
                    {line.text}
                  </h2>
                </div>
              ))}
            </div>

            <p
              ref={bodyRef}
              className="font-body text-[15px] leading-relaxed text-muted mb-8"
              style={{ maxWidth: '420px', opacity: 0, transform: 'translateY(20px)' }}
            >
              HeroFit was built for those who train with intention &mdash; athletes, professionals,
              and anyone who refuses to settle for mediocrity. Every zone, every coach,
              every programme exists for one reason: to make you better than yesterday.
            </p>

            <div ref={statRef} style={{ opacity: 0, transform: 'translateY(20px)' }}>
              <p className="font-display font-bold text-lime" style={{ fontSize: 'clamp(60px,8vw,90px)' }}>
                5,000+
              </p>
              <p className="font-display text-[14px] text-muted font-medium tracking-[0.05em]">
                ATHLETES TRANSFORMED
              </p>
            </div>
          </div>

          <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-lime" />
        </div>
      </div>
    </section>
  )
}
