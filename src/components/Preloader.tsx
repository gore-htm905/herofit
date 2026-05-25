'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import Logo from './Logo'

const cells = [
  {
    id: 'hero',
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
    label: 'ELITE GYM',
    span: 'row-span-3',
  },
  { id: 'c2', src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=75', label: 'BATTLE ROPES' },
  { id: 'c3', src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=75', label: 'CARDIO' },
  { id: 'c4', src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=75', label: 'BOXING' },
  { id: 'c5', src: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=75', label: 'SQUAT RACK' },
  { id: 'c6', src: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=75', label: 'STRENGTH' },
  { id: 'c7', src: 'https://images.unsplash.com/photo-1508215885820-4585e56135c8?w=600&q=75', label: 'DEADLIFT' },
  { id: 'c8', src: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=75', label: 'DUMBBELLS' },
  { id: 'c9', src: 'https://images.unsplash.com/photo-1533681904393-9ab6eee7e408?w=600&q=75', label: 'ROWING' },
  { id: 'c10', src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=75', label: 'PULL UP' },
]

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const cellsRef = useRef<(HTMLDivElement | null)[]>([])
  const overlayRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const skipRef = useRef<HTMLButtonElement>(null)
  const [show, setShow] = useState(true)
  const skipped = useRef(false)

  const skipTimeline = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setShow(false)
        onComplete()
      },
    })

    skipTimeline.current = tl

    tl.set(cellsRef.current.filter(Boolean), { clipPath: 'inset(100% 0 0 0)' })

    tl.to(
      cellsRef.current.filter(Boolean),
      {
        clipPath: 'inset(0% 0 0 0)',
        duration: 0.7,
        ease: 'power2.out',
        stagger: { each: 0.06, from: 0 },
      },
      0.1
    )

    const heroEl = cellsRef.current[0]
    if (heroEl) {
      tl.to(heroEl.querySelector('img'), { scale: 1.05, duration: 8, ease: 'none' }, 0.5)
    }

    tl.to(overlayRef.current, { opacity: 1, duration: 0.6 }, 1.2)

    const headline = headlineRef.current
    if (headline) {
      const chars = headline.textContent?.split('') || []
      headline.textContent = ''
      chars.forEach((char) => {
        const span = document.createElement('span')
        span.textContent = char
        span.style.opacity = '0'
        span.style.display = 'inline-block'
        headline.appendChild(span)
      })
      const spans = headline.querySelectorAll('span')
      tl.to(spans, { opacity: 1, y: 0, duration: 0.15, stagger: 0.03 }, 1.3)
    }

    tl.to(progressRef.current, { width: '100%', duration: 6.3, ease: 'linear' }, 1.8)
    tl.to(labelRef.current, { opacity: 1, duration: 0.4 }, 1.8)
    tl.to(skipRef.current, { opacity: 1, duration: 0.4 }, 2.0)

    tl.to(cellsRef.current.filter(Boolean), { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'power2.in', stagger: { each: 0.04, from: 'end' } }, 6.5)
    tl.to(containerRef.current, { opacity: 0, duration: 0.4 }, 7.5)

    return () => {
      tl.kill()
    }
  }, [onComplete])

  const handleSkip = () => {
    if (skipped.current) return
    skipped.current = true
    const tl = gsap.timeline({
      onComplete: () => {
        setShow(false)
        onComplete()
      },
    })
    tl.to(cellsRef.current.filter(Boolean), { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'power2.in', stagger: { each: 0.04, from: 'end' } }, 0)
    tl.to(containerRef.current, { opacity: 0, duration: 0.4 }, 0.8)
  }

  if (!show) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-void flex flex-col"
    >
      <div className="flex-1 grid grid-cols-4 grid-rows-3 gap-[2px] p-[2px] h-full">
        {cells.map((cell, i) => (
          <div
            key={cell.id}
            ref={(el) => { cellsRef.current[i] = el }}
            className={`relative overflow-hidden ${cell.span || ''} ${i === 0 ? 'col-span-2' : ''}`}
            style={{ clipPath: 'inset(100% 0 0 0)' }}
          >
            <img
              src={cell.src}
              alt=""
              className="absolute inset-0 w-full h-full object-cover brightness-[0.5] saturate-[0.7]"
              style={{ willChange: 'transform' }}
            />
            <span className="absolute bottom-2 left-2 font-display text-[10px] uppercase text-muted z-10">
              {cell.label}
            </span>
          </div>
        ))}
      </div>

      <div
        ref={overlayRef}
        className="absolute inset-0 flex flex-col items-center justify-center gap-6"
        style={{ opacity: 0 }}
      >
        <Logo size={64} />
        <div className="text-center">
          <p className="font-body text-xs text-muted uppercase tracking-[0.2em] mb-2">
            ELITE PERFORMANCE CLUB
          </p>
          <div
            ref={headlineRef}
            className="font-display font-bold text-lime leading-none"
            style={{ fontSize: 'clamp(28px,4vw,52px)' }}
          >
            WHERE DISCIPLINE CREATES LEGENDS
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-[200px] h-[2px] bg-ghost rounded-full overflow-hidden">
            <div
              ref={progressRef}
              className="h-full bg-lime rounded-full"
              style={{ width: '0%' }}
            />
          </div>
          <div ref={labelRef} className="font-body text-[11px] text-muted uppercase tracking-[0.1em]" style={{ opacity: 0 }}>
            PREPARING ELITE EXPERIENCE
          </div>
        </div>
        <button
          ref={skipRef}
          onClick={handleSkip}
          className="font-body text-[11px] text-muted uppercase tracking-[0.1em] hover:text-lime transition-colors"
          style={{ opacity: 0 }}
        >
          SKIP →
        </button>
      </div>
    </div>
  )
}
