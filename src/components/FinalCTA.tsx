'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const words = ['YOUR', 'NEXT', 'LEVEL']
const words2 = ['STARTS', 'NOW']

const PARTICLE_COUNT = 20

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const smokeRefs = useRef<(HTMLDivElement | null)[]>([])

  const [particles, setParticles] = useState<{ id: number; size: number; left: number; delay: number; duration: number }[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        id: i,
        size: Math.random() * 2 + 1.5,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 3,
      }))
    )
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            gsap.set(bgRef.current, { scale: 1 + self.progress * 0.08 })
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="join"
      className="relative h-screen w-full overflow-hidden bg-void"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=80)',
          filter: 'brightness(0.22) saturate(0.5)',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-void/30 via-transparent to-void/85" />
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(132,160,49,0.04), transparent 60%)',
        }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          ref={(el) => { smokeRefs.current[0] = el }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full"
          style={{
            background: 'rgba(132,160,49,0.08)',
            filter: 'blur(80px)',
            animation: 'smolder 12s ease-in-out infinite',
          }}
        />
        <div
          ref={(el) => { smokeRefs.current[1] = el }}
          className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full"
          style={{
            background: 'rgba(86,6,206,0.08)',
            filter: 'blur(60px)',
            animation: 'smolder 15s ease-in-out infinite',
            animationDelay: '3s',
          }}
        />
        <div
          ref={(el) => { smokeRefs.current[2] = el }}
          className="absolute bottom-1/3 left-1/3 w-56 h-56 rounded-full"
          style={{
            background: 'rgba(132,160,49,0.06)',
            filter: 'blur(70px)',
            animation: 'smolder 14s ease-in-out infinite',
            animationDelay: '6s',
          }}
        />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-lime"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              bottom: '0%',
              opacity: 0,
              animation: `particle-float ${p.duration}s ${p.delay}s infinite ease-out`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-xs text-muted uppercase tracking-[0.2em] mb-4"
        >
          ELITE PERFORMANCE CLUB
        </motion.p>

        <h2 className="text-center leading-none mb-4">
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-white block leading-[0.9]"
              style={{ fontSize: 'clamp(60px,10vw,120px)' }}
            >
              {word}
            </motion.span>
          ))}
          {words2.map((word, i) => (
            <motion.span
              key={word}
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i + words.length) * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-lime block leading-[0.9]"
              style={{ fontSize: 'clamp(60px,10vw,120px)' }}
            >
              {word}
            </motion.span>
          ))}
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="font-body text-sm text-muted text-center max-w-md mb-10"
        >
          Join 5,000+ athletes who chose to train without limits.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#"
            className="inline-flex items-center justify-center h-[52px] px-12 bg-lime text-void font-display font-bold text-sm tracking-[0.1em] uppercase hover:bg-lime-dim transition-colors"
            style={{ borderRadius: 4 }}
          >
            JOIN HEROFIT
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center h-[52px] px-8 border border-ghost text-muted font-display font-bold text-sm tracking-[0.1em] uppercase hover:border-lime hover:text-lime transition-colors"
            style={{ borderRadius: 4 }}
          >
            BOOK A FACILITY TOUR
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.3 }}
          className="flex items-center gap-4 mt-12"
        >
          {['24/7 ACCESS', '12 ELITE COACHES', '5000+ MEMBERS'].map((item, i) => (
            <div key={item} className="flex items-center gap-4">
              <span className="font-body text-[11px] text-muted uppercase tracking-[0.12em]">{item}</span>
              {i < 2 && <span className="text-lime text-xs">◆</span>}
            </div>
          ))}
        </motion.div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-[15%] pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(132,160,49,0.03), transparent)',
        }}
      />
    </section>
  )
}
