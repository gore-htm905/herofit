'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export default function TransformSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftPanelRef = useRef<HTMLDivElement>(null)
  const rightPanelRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (leftPanelRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          pin: true,
          scrub: 1,
        })
      }

      if (leftPanelRef.current && rightPanelRef.current) {
        gsap.to(leftPanelRef.current, {
          clipPath: 'inset(0 50% 0 0)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
        gsap.to(rightPanelRef.current, {
          clipPath: 'inset(0 0 0 0)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }

      if (dividerRef.current) {
        gsap.fromTo(
          dividerRef.current,
          { left: '0%' },
          {
            left: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )
      }

      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.querySelectorAll('.transform-stat'),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 50%',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-void"
    >
      <div className="absolute inset-0 flex">
        <div
          ref={leftPanelRef}
          className="absolute inset-0 w-full h-full"
          style={{ clipPath: 'inset(0 0 0 0)' }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=900&q=80)',
              filter: 'grayscale(0.8) brightness(0.4)',
            }}
          />
          <div className="absolute bottom-12 left-12">
            <span className="font-display text-xs text-muted uppercase tracking-[0.15em]">BEFORE</span>
          </div>
        </div>

        <div
          ref={rightPanelRef}
          className="absolute inset-0 w-full h-full"
          style={{ clipPath: 'inset(0 0 0 100%)' }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900&q=80)',
              filter: 'brightness(0.7)',
            }}
          />
          <div className="absolute bottom-12 right-12">
            <span className="font-display text-xs text-lime uppercase tracking-[0.15em]">AFTER</span>
          </div>
        </div>

        <div
          ref={dividerRef}
          className="absolute top-0 bottom-0 w-[2px] bg-lime z-10"
          style={{ left: '0%', transform: 'translateX(-1px)' }}
        />
      </div>

      <div ref={statsRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center space-y-4">
        <p className="transform-stat font-display font-bold text-5xl text-lime">— 12 KG</p>
        <p className="transform-stat font-display text-2xl text-ghost">90 DAYS</p>
        <p className="transform-stat font-display font-bold text-3xl text-lime">+ 18% STRENGTH GAIN</p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <p className="font-display font-bold text-center text-white whitespace-nowrap"
          style={{ fontSize: 'clamp(28px,4vw,48px)', letterSpacing: '0.12em' }}>
          EVERY REP. EVERY SET. EVERY SACRIFICE.
        </p>
      </div>
    </section>
  )
}
