'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const BarbellSVG = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#84A031" strokeWidth="1.5" strokeLinecap="round">
    <rect x="4" y="17" width="6" height="6" rx="1" />
    <rect x="30" y="17" width="6" height="6" rx="1" />
    <line x1="10" y1="20" x2="30" y2="20" />
    <line x1="13" y1="16" x2="13" y2="24" strokeWidth="1" />
    <line x1="27" y1="16" x2="27" y2="24" strokeWidth="1" />
  </svg>
)

const LeafSVG = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 20 C20 12 28 6 32 8 C34 12 28 20 20 20Z" />
    <path d="M20 20 C20 12 12 6 8 8 C6 12 12 20 20 20Z" />
    <line x1="20" y1="20" x2="20" y2="36" />
  </svg>
)

const ArrowSVG = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#84A031" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 32 L20 8 M12 16 L20 8 L28 16" />
    <path d="M8 26 L4 26 M8 30 L2 30 M8 22 L4 22" strokeWidth="1" />
  </svg>
)

const pillars = [
  {
    num: '01',
    title: 'TRAIN HARDER',
    icon: <BarbellSVG />,
    body: 'State-of-the-art equipment across 5 specialist zones. Every surface engineered for maximum output.',
    accent: '#84A031',
  },
  {
    num: '02',
    title: 'RECOVER SMARTER',
    icon: <LeafSVG />,
    body: 'Cryotherapy, sauna, hydrotherapy \u2014 because your recovery is where the real gains happen.',
    accent: '#8B5CF6',
  },
  {
    num: '03',
    title: 'PERFORM BEYOND',
    icon: <ArrowSVG />,
    body: 'World-class coaching staff, performance analytics, and a community that pushes you past your limits.',
    accent: '#84A031',
  },
]

export default function HeroFitMethod() {
  const sectionRef = useRef<HTMLElement>(null)
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([])
  const numRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      pillarRefs.current.forEach((el, i) => {
        if (!el) return
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 30%',
          onEnter: () => {
            gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, delay: i * 0.2, ease: 'power2.out' })
          },
          once: true,
        })
      })

      numRefs.current.forEach((el) => {
        if (!el) return
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            el.style.transform = `translateY(${self.progress * 40 * 0.4}px)`
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="w-full py-28 bg-surface overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center mb-20">
        <h2 className="font-display font-bold text-white leading-none mb-4"
          style={{ fontSize: 'clamp(36px,5vw,56px)' }}>
          THE METHOD
        </h2>
        <p className="font-body text-sm text-muted mx-auto" style={{ maxWidth: '560px', lineHeight: '1.7' }}>
          A proven system built around three pillars of elite performance.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-8 md:gap-4">
          {pillars.map((p, i) => (
            <div
              key={p.num}
              ref={(el) => { pillarRefs.current[i] = el }}
              className="flex-1 relative border border-ghost p-8"
              style={{ borderRadius: 4, opacity: 0, transform: 'translateY(40px)' }}
            >
              <div
                ref={(el) => { numRefs.current[i] = el }}
                className="font-display font-bold leading-none pointer-events-none select-none"
                style={{
                  fontSize: 'clamp(80px,10vw,120px)',
                  color: '#1E1E26',
                  position: 'absolute',
                  top: -10,
                  right: 8,
                  lineHeight: 1,
                }}
              >
                {p.num}
              </div>

              <div className="relative z-10">
                <div className="mb-4">{p.icon}</div>
                <h3 className="font-display font-bold text-[28px] text-white mb-2">{p.title}</h3>
                <div className="w-10 h-0.5 mb-4" style={{ background: p.accent }} />
                <p className="font-body text-sm text-muted leading-relaxed" style={{ maxWidth: '280px' }}>
                  {p.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-20">
        <div className="w-full h-[1px] bg-ghost" />
      </div>
    </section>
  )
}
