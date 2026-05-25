'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

interface GaugeData {
  label: string
  value: number
  unit: string
  color: string
  icon: React.ReactNode
}

const ECGIcon = ({ color }: { color: string }) => (
  <polyline points="30,50 36,50 39,38 43,62 47,34 51,50 57,50 63,50 66,50 70,50" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
)

const LightningIcon = ({ color }: { color: string }) => (
  <path d="M 55,32 L 44,50 L 52,50 L 45,68 L 56,50 L 48,50 Z" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
)

const RefreshIcon = ({ color }: { color: string }) => (
  <>
    <path d="M 38,42 A 12,12 0 1,1 50,62" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M 38,42 L 44,40 L 42,46" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

const ArmIcon = ({ color }: { color: string }) => (
  <path d="M 38,58 Q 36,46 42,42 Q 50,36 58,42 Q 62,46 60,52 Q 58,58 50,60 Q 44,62 38,58" fill="rgba(86,6,206,0.08)" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
)

const FlameIcon = ({ color }: { color: string }) => (
  <path d="M 50,66 C 38,60 36,48 44,40 C 44,48 50,46 50,40 C 54,46 62,50 58,58 C 56,64 50,66 50,66 Z" fill="rgba(132,160,49,0.08)" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
)

const RunningIcon = ({ color }: { color: string }) => (
  <>
    <circle cx="50" cy="34" r="4" fill="none" stroke={color} strokeWidth="1.5" />
    <path d="M 50,38 L 50,52 M 42,44 L 58,44 M 50,52 L 43,62 M 50,52 L 57,62" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </>
)

const ArrowIcon = ({ color }: { color: string }) => (
  <>
    <path d="M 50,62 L 50,38 M 44,44 L 50,38 L 56,44" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 40,50 L 36,50 M 40,54 L 34,54 M 40,46 L 36,46" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </>
)

const gauges: GaugeData[] = [
  { label: 'HEART RATE', value: 147, unit: 'BPM', color: '#EF4444', icon: <ECGIcon color="#EF4444" /> },
  { label: 'STAMINA', value: 84, unit: '%', color: '#84A031', icon: <LightningIcon color="#84A031" /> },
  { label: 'RECOVERY INDEX', value: 91, unit: '%', color: '#0A7AFF', icon: <RefreshIcon color="#0A7AFF" /> },
  { label: 'MUSCLE LOAD', value: 73, unit: '%', color: '#5606CE', icon: <ArmIcon color="#5606CE" /> },
  { label: 'CALORIES', value: 2840, unit: 'KCAL', color: '#84A031', icon: <FlameIcon color="#84A031" /> },
  { label: 'ENDURANCE', value: 88, unit: '%', color: '#AFA9EC', icon: <RunningIcon color="#AFA9EC" /> },
  { label: 'POWER OUTPUT', value: 96, unit: '%', color: '#EF4444', icon: <ArrowIcon color="#EF4444" /> },
]

const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function PerformanceHUD() {
  const sectionRef = useRef<HTMLElement>(null)
  const circlesRef = useRef<(SVGCircleElement | null)[]>([])
  const valuesRef = useRef<(HTMLSpanElement | null)[]>([])
  const iconsRef = useRef<(SVGGElement | null)[]>([])
  const ringsRef = useRef<(SVGCircleElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gauges.forEach((g, i) => {
        const circle = circlesRef.current[i]
        const valEl = valuesRef.current[i]
        const iconEl = iconsRef.current[i]
        const ringEl = ringsRef.current[i]
        if (!circle || !valEl) return

        const fillLength = (g.value / (g.label === 'HEART RATE' ? 220 : g.label === 'CALORIES' ? 5000 : 100)) * CIRCUMFERENCE

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 75%',
          onEnter: () => {
            gsap.to(circle, {
              strokeDashoffset: CIRCUMFERENCE - fillLength,
              duration: 1.8,
              ease: 'power2.out',
            })
            gsap.fromTo(valEl, { textContent: '0' }, {
              textContent: g.value,
              duration: 1.8,
              ease: 'power2.out',
              snap: { textContent: 1 },
              onUpdate: () => {
                valEl.textContent = g.unit === 'KCAL' ? `${parseInt(valEl.textContent || '0').toLocaleString()} ${g.unit}` : `${parseInt(valEl.textContent || '0')} ${g.unit}`
              },
            })
            if (iconEl) {
              gsap.fromTo(iconEl, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: i * 0.15 + 0.4 })
            }
            if (ringEl) {
              gsap.to(ringEl, { opacity: 1, duration: 0.3, delay: i * 0.15 + 0.6 })
            }
          },
          once: true,
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full py-28 overflow-hidden bg-void">
      <div className="scanning-line" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-end mb-6 gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-lime animate-pulse" />
          <p className="font-display text-[11px] text-muted uppercase tracking-[0.15em]">
            LIVE SESSION DATA
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-6 mt-12">
          {gauges.map((g, i) => (
            <div
              key={g.label}
              className="relative flex flex-col items-center group"
            >
              <div className="absolute inset-0 border border-ghost opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ borderRadius: 4 }}>
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-lime" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-lime" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-lime" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-lime" />
              </div>

              <svg width="130" height="130" viewBox="0 0 130 130" className="mb-2">
                <circle
                  cx="65"
                  cy="65"
                  r={RADIUS}
                  fill="none"
                  stroke="#1E1E26"
                  strokeWidth="6"
                />
                <circle
                  ref={(el) => { ringsRef.current[i] = el }}
                  cx="65"
                  cy="65"
                  r="56"
                  fill="none"
                  stroke={g.color}
                  strokeWidth="1"
                  opacity="0"
                  style={{ willChange: 'opacity' }}
                />
                <circle
                  ref={(el) => { circlesRef.current[i] = el }}
                  cx="65"
                  cy="65"
                  r={RADIUS}
                  fill="none"
                  stroke={g.color}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={CIRCUMFERENCE}
                  transform="rotate(-90 65 65)"
                  style={{ willChange: 'stroke-dashoffset' }}
                />
                <g
                  ref={(el) => { iconsRef.current[i] = el }}
                  opacity="0"
                  transform="translate(37, 37)"
                  style={{ willChange: 'opacity' }}
                >
                  {g.icon}
                </g>
              </svg>

              <span
                ref={(el) => { valuesRef.current[i] = el }}
                className="font-display font-bold text-lg text-lime"
              >
                0
              </span>
              <span className="font-display text-[10px] text-muted uppercase tracking-[0.1em] mt-1">
                {g.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
