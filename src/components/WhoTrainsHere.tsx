'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

interface AudienceCard {
  title: string
  sub: string
  badge: string
  badgeColor: string
  accent: string
  bg: string
}

const cards: AudienceCard[] = [
  {
    title: 'THE COMPETITOR',
    sub: 'Athletes who train to win. Our strength zones and coaching staff are built around competition-ready programming.',
    badge: 'STRENGTH \u00B7 COMBAT',
    badgeColor: '#84A031',
    accent: '#84A031',
    bg: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80',
  },
  {
    title: 'THE TRANSFORMER',
    sub: 'Those on a body transformation journey. Our coaches build structured plans that deliver measurable results.',
    badge: 'WEIGHTS \u00B7 CARDIO',
    badgeColor: '#5606CE',
    accent: '#5606CE',
    bg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
  },
  {
    title: 'THE RECOVERER',
    sub: 'Injury rehab, active recovery, and longevity training. Our recovery zone is a world-class facility in itself.',
    badge: 'RECOVERY \u00B7 AQUA',
    badgeColor: '#8B5CF6',
    accent: '#8B5CF6',
    bg: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
  },
  {
    title: 'THE ELITE',
    sub: 'Professional athletes and coaches who demand the best. No compromises on equipment, space, or coaching quality.',
    badge: 'ALL ZONES',
    badgeColor: '#EF4444',
    accent: '#EF4444',
    bg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
  },
]

function CornerBracket({ color }: { color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.5" className="absolute top-3 left-3">
      <path d="M1 1 L1 8 M1 1 L8 1" />
    </svg>
  )
}

function Card({ card, index }: { card: AudienceCard; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = cardRef.current
      if (!el) return
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: index * 0.12, ease: 'power2.out' })
        },
        once: true,
      })
    }, cardRef)

    return () => ctx.revert()
  }, [index])

  return (
    <div
      ref={cardRef}
      className="relative overflow-hidden group"
      style={{
        height: '420px',
        borderRadius: 8,
        border: '0.5px solid #1E1E26',
        transition: 'border-color 0.3s, transform 0.3s',
        opacity: 0,
        transform: 'translateY(30px)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = card.accent
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#1E1E26'
        e.currentTarget.style.transform = 'translateY(0px)'
      }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-[filter] duration-500"
        style={{ backgroundImage: `url(${card.bg})`, filter: 'brightness(0.25)', willChange: 'filter' }}
        onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(0.45)' }}
        onMouseLeave={(e) => { e.currentTarget.style.filter = 'brightness(0.25)' }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(3,3,4,0) 0%, rgba(3,3,4,0.92) 100%)' }}
      />

      <CornerBracket color={card.accent} />

      <div className="absolute bottom-0 left-0 right-0 p-7 z-10">
        <h3 className="font-display font-bold text-[28px] text-white mb-2">{card.title}</h3>
        <p className="font-body text-sm text-muted leading-relaxed mb-4" style={{ maxWidth: '340px' }}>
          {card.sub}
        </p>
        <span
          className="inline-block px-3 py-1 font-display text-[12px] tracking-[0.08em] uppercase"
          style={{
            backgroundColor: `${card.badgeColor}1F`,
            border: `0.5px solid ${card.badgeColor}`,
            color: card.badgeColor,
            borderRadius: 4,
          }}
        >
          {card.badge}
        </span>
      </div>
    </div>
  )
}

export default function WhoTrainsHere() {
  return (
    <section className="w-full py-28 bg-[#030304]">
      <div className="max-w-6xl mx-auto px-6 mb-16 text-center">
        <h2 className="font-display font-bold text-white leading-none"
          style={{ fontSize: 'clamp(48px,7vw,80px)' }}>
          WHO TRAINS
          <br />
          <span className="text-lime">HERE</span>
        </h2>
        <p className="font-body text-sm text-muted mt-4" style={{ maxWidth: '480px', margin: '12px auto 0' }}>
          From beginners to elite athletes &mdash; every serious person belongs.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <Card key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
