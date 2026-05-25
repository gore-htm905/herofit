'use client'

import { useEffect, useRef, useState } from 'react'

const DumbbellSilhouette = () => (
  <svg width="200" height="100" viewBox="0 0 200 100" fill="none" stroke="#84A031" strokeWidth="1" opacity="0.06" className="absolute bottom-24 left-16">
    <rect x="10" y="30" width="20" height="40" rx="3" />
    <rect x="170" y="30" width="20" height="40" rx="3" />
    <rect x="30" y="40" width="140" height="20" rx="2" />
  </svg>
)

const BarbellSilhouette = () => (
  <svg width="300" height="40" viewBox="0 0 300 40" fill="none" stroke="#5606CE" strokeWidth="1" opacity="0.04" className="absolute top-32 right-16">
    <rect x="5" y="5" width="30" height="30" rx="4" />
    <rect x="265" y="5" width="30" height="30" rx="4" />
    <line x1="35" y1="20" x2="265" y2="20" />
    <line x1="80" y1="12" x2="80" y2="28" strokeWidth="0.5" />
    <line x1="220" y1="12" x2="220" y2="28" strokeWidth="0.5" />
    <line x1="150" y1="12" x2="150" y2="28" strokeWidth="0.5" />
  </svg>
)

const GloveSilhouette = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="white" strokeWidth="1" opacity="0.05" className="absolute top-1/2 right-32">
    <rect x="24" y="36" width="48" height="60" rx="12" />
    <rect x="36" y="24" width="24" height="24" rx="6" />
    <path d="M30 84 Q12 78 18 66" />
  </svg>
)

const PulleySilhouette = () => (
  <svg width="100" height="160" viewBox="0 0 100 160" fill="none" stroke="#84A031" strokeWidth="1" opacity="0.04" className="absolute top-20 left-1/4">
    <circle cx="50" cy="30" r="16" />
    <line x1="50" y1="46" x2="50" y2="140" />
    <rect x="30" y="110" width="40" height="30" rx="4" />
    <line x1="34" y1="46" x2="34" y2="110" />
    <line x1="66" y1="46" x2="66" y2="110" />
  </svg>
)

export default function GymEnvironment() {
  const [particles, setParticles] = useState<{ id: number; size: number; x: number; y: number; duration: number; delay: number }[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        size: Math.random() * 2 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 6 + 4,
        delay: Math.random() * 4,
      }))
    )
  }, [])
  const sectionRef = useRef<HTMLElement>(null)
  const layersRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleMouseMove = (e: MouseEvent) => {
      const xPct = (e.clientX / window.innerWidth - 0.5) * 2
      const yPct = (e.clientY / window.innerHeight - 0.5) * 2

      layersRef.current.forEach((layer) => {
        if (!layer) return
        const speed = parseFloat(layer.dataset.speed || '0')
        layer.style.transform = `translate(${xPct * speed * 60}px, ${yPct * speed * 60}px)`
      })

      section.style.setProperty('--mx', `${e.clientX}px`)
      section.style.setProperty('--my', `${e.clientY}px`)
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-void"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=80)',
          filter: 'brightness(0.1)',
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none transition-all duration-100"
        style={{
          background: 'radial-gradient(600px at var(--mx, 50%) var(--my, 50%), rgba(132,160,49,0.06), transparent)',
        }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div ref={(el) => { layersRef.current[0] = el }} data-speed="0.02" className="absolute inset-0 will-change-transform">
          <div className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800&q=80)', filter: 'brightness(0.12)' }}
          />
        </div>
        <div ref={(el) => { layersRef.current[1] = el }} data-speed="0.04" className="will-change-transform"><DumbbellSilhouette /></div>
        <div ref={(el) => { layersRef.current[2] = el }} data-speed="0.07" className="will-change-transform"><BarbellSilhouette /></div>
        <div ref={(el) => { layersRef.current[3] = el }} data-speed="0.10" className="will-change-transform"><GloveSilhouette /></div>
        <div ref={(el) => { layersRef.current[4] = el }} data-speed="0.14" className="will-change-transform"><PulleySilhouette /></div>

        <div ref={(el) => { layersRef.current[5] = el }} data-speed="0.18" className="absolute inset-0 will-change-transform">
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full bg-lime"
              style={{
                width: p.size,
                height: p.size,
                left: `${p.x}%`,
                top: `${p.y}%`,
                opacity: 0.6,
                animation: `particle-float ${p.duration}s ${p.delay}s infinite linear`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-purple blur-[120px] opacity-[0.06] pointer-events-none animate-pulse" style={{ animationDuration: '15s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-lime blur-[100px] opacity-[0.05] pointer-events-none animate-pulse" style={{ animationDuration: '18s', animationDelay: '3s' }} />

      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h2 className="font-display font-bold text-white text-center leading-none mb-4"
          style={{ fontSize: 'clamp(36px,5vw,64px)', letterSpacing: '0.08em' }}>
          STEP INSIDE
          <br />
          <span className="text-lime">THE FACILITY</span>
        </h2>
        <p className="font-body text-sm text-muted text-center max-w-md mb-8">
          15,000 sq ft of elite performance infrastructure
        </p>
        <a
          href="#"
          className="inline-flex items-center justify-center h-12 px-8 border border-ghost text-lime font-display font-bold text-sm tracking-[0.1em] uppercase hover:border-lime transition-colors"
          style={{ borderRadius: 4 }}
        >
          TAKE A VIRTUAL TOUR →
        </a>
      </div>
    </section>
  )
}
