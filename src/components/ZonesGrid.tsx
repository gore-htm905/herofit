'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from '@/lib/gsap'

const BarbellIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <rect x="4" y="17" width="6" height="6" rx="1" />
    <rect x="30" y="17" width="6" height="6" rx="1" />
    <line x1="10" y1="20" x2="30" y2="20" />
    <line x1="13" y1="16" x2="13" y2="24" strokeWidth="1" />
    <line x1="27" y1="16" x2="27" y2="24" strokeWidth="1" />
  </svg>
)

const RunningIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="8" r="3" />
    <path d="M12 20 L18 15 L21 20 L26 24 L26 36" />
    <path d="M21 20 L26 16 L30 20" />
    <line x1="15" y1="36" x2="18" y2="28" />
    <line x1="26" y1="36" x2="28" y2="28" />
  </svg>
)

const WaveIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M4 24 Q10 14 16 24 Q22 34 28 24 Q34 14 40 24" />
    <path d="M4 28 Q10 18 16 28 Q22 38 28 28 Q34 18 40 28" />
  </svg>
)

const LeafIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 20 C20 12 28 6 32 8 C34 12 28 20 20 20Z" />
    <path d="M20 20 C20 12 12 6 8 8 C6 12 12 20 20 20Z" />
    <line x1="20" y1="20" x2="20" y2="36" />
  </svg>
)

const GloveIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="12" width="16" height="20" rx="4" />
    <rect x="12" y="8" width="8" height="8" rx="2" />
    <path d="M10 28 Q4 26 6 22" />
    <line x1="24" y1="18" x2="28" y2="18" />
  </svg>
)

const zones = [
  { name: 'WEIGHTS', color: '#5606CE', icon: <BarbellIcon />, desc: 'Elite strength systems with precision-engineered racks and Olympic platforms.', highlights: ['12 Racks', 'Olympic Platforms', 'Calibrated Plates'] },
  { name: 'CARDIO', color: '#84A031', icon: <RunningIcon />, desc: 'State-of-the-art cardiovascular machines with performance tracking integration.', highlights: ['20 Machines', 'HIIT Zone', 'Recovery Tracking'] },
  { name: 'AQUA', color: '#0A7AFF', icon: <WaveIcon />, desc: 'Saltwater training pools for low-impact recovery and aquatic resistance.', highlights: ['Lap Pool', 'Cold Plunge', 'Recovery Circuit'] },
  { name: 'RECOVERY', color: '#8B5CF6', icon: <LeafIcon />, desc: 'Sports science backed recovery protocols with compression and cryotherapy.', highlights: ['Cryotherapy', 'Compression', 'Normatec'] },
  { name: 'COMBAT', color: '#EF4444', icon: <GloveIcon />, desc: 'Professional boxing and martial arts zone with smart bag technology.', highlights: ['Smart Bags', 'Speed Zone', 'Tech Flooring'] },
]

export default function ZonesGrid() {
  const [activeZone, setActiveZone] = useState<number | null>(null)
  const [showDrawer, setShowDrawer] = useState(false)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    cardRefs.current.forEach((card, i) => {
      if (!card) return
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { flex: 3, duration: 0.45, ease: 'power2.out' })
        cardRefs.current.forEach((other, j) => {
          if (j !== i && other) gsap.to(other, { flex: 1, duration: 0.45, ease: 'power2.out' })
        })
      })
      card.addEventListener('mouseleave', () => {
        cardRefs.current.forEach((c) => {
          if (c) gsap.to(c, { flex: 1, duration: 0.45, ease: 'power2.out' })
        })
      })
    })
  }, [])

  return (
    <section id="zones" className="w-full py-24 bg-void">
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <p className="font-display text-xs text-muted uppercase tracking-[0.15em] mb-2">
          FACILITY ZONES
        </p>
        <h2 className="font-display font-bold text-white leading-none"
          style={{ fontSize: 'clamp(36px,5vw,64px)' }}>
          FIVE ELITE
          <br />
          <span className="text-lime">TRAINING ZONES</span>
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-2 px-6 max-w-6xl mx-auto h-[400px]">
        {zones.map((zone, i) => (
          <motion.div
            key={zone.name}
            ref={(el) => { cardRefs.current[i] = el }}
            className="relative flex-1 flex flex-col items-center justify-center border border-ghost overflow-hidden cursor-pointer group"
            style={{ borderRadius: 4, minWidth: 0 }}
            onMouseEnter={() => setActiveZone(i)}
            onMouseLeave={() => setActiveZone(null)}
            onClick={() => { setShowDrawer(true); setActiveZone(i) }}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
              style={{ background: `radial-gradient(ellipse at center, ${zone.color}, transparent)` }}
            />
            <div className="relative z-10 flex flex-col items-center gap-3 text-center px-4">
              <div style={{ color: zone.color }}>{zone.icon}</div>
              <h3
                className="font-display font-bold text-lg tracking-[0.08em] uppercase"
                style={{ color: activeZone === i ? zone.color : '#F0F0F0' }}
              >
                {zone.name}
              </h3>
              <span className="font-body text-[10px] text-muted uppercase tracking-[0.1em]">
                TAP TO EXPLORE
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showDrawer && activeZone !== null && (
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-ghost"
            style={{ borderRadius: '12px 12px 0 0' }}
          >
            <div className="max-w-6xl mx-auto px-8 py-10">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div style={{ color: zones[activeZone].color }}>{zones[activeZone].icon}</div>
                    <h3 className="font-display font-bold text-2xl text-white tracking-[0.05em] uppercase"
                      style={{ color: zones[activeZone].color }}>
                      {zones[activeZone].name}
                    </h3>
                  </div>
                  <p className="font-body text-sm text-muted max-w-lg">{zones[activeZone].desc}</p>
                </div>
                <button
                  onClick={() => setShowDrawer(false)}
                  className="font-body text-xs text-muted hover:text-lime transition-colors"
                >
                  CLOSE ✕
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {zones[activeZone].highlights.map((h) => (
                  <div key={h} className="border border-ghost px-4 py-3" style={{ borderRadius: 4 }}>
                    <span className="font-display text-sm text-lime tracking-[0.08em] uppercase">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
