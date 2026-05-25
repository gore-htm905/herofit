'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '@/lib/gsap'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const pulseRef = useRef<SVGTextElement>(null)
  const taglineRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollCueRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (pulseRef.current) {
        tl.to(pulseRef.current, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, 0)
      }

      if (taglineRef.current) {
        const letters = taglineRef.current.querySelectorAll('.tagline-letter')
        tl.to(letters, { opacity: 1, y: 0, duration: 0.3, stagger: 0.04 }, '-=0.2')
      }

      if (subtitleRef.current) {
        tl.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 1.5)
      }

      if (ctaRef.current) {
        tl.fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 1.7)
      }

      if (scrollCueRef.current) {
        tl.fromTo(scrollCueRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 2.2)
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-void"
      style={{ cursor: 'none' }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center brightness-[0.22] saturate-[0.5]"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=80)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void/80" />

      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none"
        viewBox="0 0 1200 400"
        preserveAspectRatio="xMidYMid meet"
      >
        <text
          ref={pulseRef}
          x="600"
          y="320"
          textAnchor="middle"
          fill="none"
          stroke="white"
          strokeWidth="1"
          fontFamily="Teko, sans-serif"
          fontWeight="700"
          fontSize="clamp(80px,12vw,160px)"
          strokeDasharray="2000"
          strokeDashoffset="2000"
          style={{ willChange: 'stroke-dashoffset' }}
        >
          PULSE
        </text>
      </svg>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ maskImage: 'radial-gradient(400px at var(--mx, 50%) var(--my, 50%), black, transparent)', WebkitMaskImage: 'radial-gradient(400px at var(--mx, 50%) var(--my, 50%), black, transparent)' }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
          e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
        }}
      />

      <div
        ref={taglineRef}
        className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-1"
      >
        {'NO LIMITS. NO EXCUSES.'.split('').map((char, i) => (
          <span
            key={i}
            className="tagline-letter font-display text-xs text-lime uppercase tracking-[0.15em] opacity-0"
            style={{ transform: 'translateY(10px)', writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>

      <div className="absolute bottom-32 left-12 max-w-xl">
        <div ref={subtitleRef} className="font-body text-sm text-muted leading-relaxed mb-8">
          Elite strength systems, recovery science, and high-performance coaching
        </div>

        <div ref={ctaRef} className="space-y-6">
          <h2 className="font-display font-bold text-lime leading-none"
            style={{ fontSize: 'clamp(32px,5vw,56px)', letterSpacing: '0.02em' }}>
            NO LIMITS. NO EXCUSES.
          </h2>

          <div className="flex items-center gap-4 flex-wrap">
            <a
              href="#join"
              className="inline-flex items-center justify-center h-12 px-8 bg-lime text-void font-display font-bold text-sm tracking-[0.1em] uppercase hover:bg-lime-dim transition-colors"
              style={{ borderRadius: 4 }}
            >
              START YOUR JOURNEY
            </a>
            <a
              href="#zones"
              className="inline-flex items-center justify-center h-12 px-8 border border-ghost text-muted font-display font-bold text-sm tracking-[0.1em] uppercase hover:border-lime hover:text-lime transition-colors"
              style={{ borderRadius: 4 }}
            >
              EXPLORE ZONES
            </a>
          </div>

          <div className="flex items-center gap-6 text-muted">
            <span className="font-body text-[11px] uppercase tracking-[0.12em]">24/7</span>
            <span className="w-[3px] h-[3px] bg-lime rounded-full" />
            <span className="font-body text-[11px] uppercase tracking-[0.12em]">12 Coaches</span>
            <span className="w-[3px] h-[3px] bg-lime rounded-full" />
            <span className="font-body text-[11px] uppercase tracking-[0.12em]">5000+ Members</span>
          </div>
        </div>
      </div>

      <div ref={scrollCueRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0">
        <span className="font-body text-[10px] text-muted uppercase tracking-[0.2em]">SCROLL TO EXPLORE</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-lime to-transparent animate-pulse" />
      </div>
    </section>
  )
}
