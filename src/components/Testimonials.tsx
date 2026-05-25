'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const stories = [
  {
    name: 'JAMES MITCHELL',
    role: 'ELITE ATHLETE',
    zone: 'WEIGHTS ZONE',
    zoneColor: '#5606CE',
    quote: 'This facility transformed my career. The recovery science alone is worth the membership.',
    stats: ['90 DAYS', '-12 KG', '+28% STRENGTH'],
    photo: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80',
    initials: 'JM',
    label: 'POWERLIFTER \u2014 3 YEARS',
  },
  {
    name: 'SOPHIA LEE',
    role: 'CROSSFIT COACH',
    zone: 'CARDIO ZONE',
    zoneColor: '#84A031',
    quote: 'I have trained in 20+ gyms worldwide. HeroFit is unmatched in every metric.',
    stats: ['6 MONTHS', '5K PB 19:42', '99% ATTENDANCE'],
    photo: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    initials: 'SL',
    label: 'MARATHON RUNNER',
  },
  {
    name: 'MARCUS WILLIAMS',
    role: 'STRENGTH COACH',
    zone: 'WEIGHTS ZONE',
    zoneColor: '#5606CE',
    quote: 'The equipment quality and coaching staff are world-class. Period.',
    stats: ['3 YEARS', '-18 KG', 'COMPETED x 4'],
    photo: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80',
    initials: 'MW',
    label: 'STRENGTH COACH',
  },
  {
    name: 'EMMA RODRIGUEZ',
    role: 'MARATHON RUNNER',
    zone: 'CARDIO ZONE',
    zoneColor: '#84A031',
    quote: 'From injury recovery to a new PR \u2014 HeroFit got me there in 90 days.',
    stats: ['90 DAYS', 'PR 3:42:18', 'ZERO INJURIES'],
    photo: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
    initials: 'ER',
    label: 'MARATHON RUNNER \u2014 2 YEARS',
  },
  {
    name: 'DAVID CHEN',
    role: 'BODYBUILDER',
    zone: 'WEIGHTS ZONE',
    zoneColor: '#5606CE',
    quote: '24/7 access with elite equipment. This is what a real gym should be.',
    stats: ['2 YEARS', '+34% MUSCLE MASS', 'STAGE READY'],
    photo: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80',
    initials: 'DC',
    label: 'BODYBUILDER \u2014 3 YEARS',
  },
]

function StoryBlock({ story, index }: { story: typeof stories[0]; index: number }) {
  const blockRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const quoteRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const isOdd = index % 2 === 0

  useEffect(() => {
    const ctx = gsap.context(() => {
      const block = blockRef.current
      if (!block) return

      if (photoRef.current) {
        ScrollTrigger.create({
          trigger: block,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(photoRef.current, {
              clipPath: isOdd ? 'inset(0 0% 0 0)' : 'inset(0 0 0 0%)',
              duration: 0.8,
              ease: 'power2.out',
            })
          },
          once: true,
        })
      }

      const textSide = isOdd ? -40 : 40
      const textSide2 = isOdd ? -40 : 40

      if (infoRef.current) {
        ScrollTrigger.create({
          trigger: block,
          start: 'top 75%',
          onEnter: () => {
            gsap.fromTo(infoRef.current, { x: textSide, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, delay: 0.3, ease: 'power2.out' })
          },
          once: true,
        })
      }
      if (quoteRef.current) {
        ScrollTrigger.create({
          trigger: block,
          start: 'top 75%',
          onEnter: () => {
            gsap.fromTo(quoteRef.current, { x: textSide2, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, delay: 0.5, ease: 'power2.out' })
          },
          once: true,
        })
      }
      if (statsRef.current) {
        ScrollTrigger.create({
          trigger: block,
          start: 'top 75%',
          onEnter: () => {
            gsap.fromTo(statsRef.current, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: 0.7, ease: 'power2.out' })
          },
          once: true,
        })
      }
      if (badgeRef.current) {
        ScrollTrigger.create({
          trigger: block,
          start: 'top 75%',
          onEnter: () => {
            gsap.fromTo(badgeRef.current, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, delay: 0.85, ease: 'power2.out' })
          },
          once: true,
        })
      }
    }, blockRef)

    return () => ctx.revert()
  }, [isOdd])

  return (
    <>
      <div
        ref={blockRef}
        className="flex flex-col md:flex-row w-full"
        style={{ minHeight: '80vh' }}
      >
        <div
          ref={photoRef}
          className={`w-full md:w-1/2 h-[50vh] md:h-auto relative overflow-hidden ${isOdd ? 'order-1' : 'order-2'}`}
          style={{ clipPath: isOdd ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${story.photo})`, filter: 'brightness(0.65) saturate(0.7)' }}
          />
          <div className={`absolute inset-0 bg-gradient-to-${isOdd ? 'r' : 'l'} from-[rgba(3,3,4,0.5)] to-transparent pointer-events-none`} />
        </div>

        <div className={`w-full md:w-1/2 flex items-center relative ${isOdd ? 'order-2' : 'order-1'}`}
          style={{ background: `linear-gradient(to ${isOdd ? 'left' : 'right'}, rgba(3,3,4,0), rgba(3,3,4,1))` }}>
          <div className="px-8 md:px-[60px] py-12 md:py-0">
            <div ref={infoRef} className="flex items-center gap-3 mb-4" style={{ opacity: 0 }}>
              <div className="relative w-[52px] h-[52px] flex-shrink-0">
                <div className="w-full h-full rounded-full bg-surface2 flex items-center justify-center font-display text-lg text-lime"
                  style={{ border: '2px solid #84A031', overflow: 'hidden' }}>
                  {story.initials}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-lime flex items-center justify-center"
                  style={{ border: '1.5px solid #030304' }}>
                  <svg width="6" height="6" viewBox="0 0 6 6" fill="none" stroke="#030304" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1.5 3 L2.5 4 L4.5 2" />
                  </svg>
                </div>
              </div>
              <div>
                <p className="font-body text-[16px] text-white font-semibold">{story.name}</p>
                <p className="font-body text-[12px] text-muted uppercase tracking-[0.1em]">{story.label}</p>
              </div>
              <span className="text-lime mx-2" style={{ fontSize: '8px' }}>&#9670;</span>
            </div>

            <div ref={quoteRef} className="relative mb-6" style={{ opacity: 0 }}>
              <span className="absolute -top-5 left-0 font-display font-bold text-[80px] text-lime opacity-30 leading-none pointer-events-none select-none">&ldquo;</span>
              <p className="font-body italic text-[18px] leading-relaxed text-[rgba(240,240,240,0.85)] pl-1 pt-4" style={{ maxWidth: '440px' }}>
                {story.quote}
              </p>
            </div>

            <div ref={statsRef} className="flex items-center gap-4 mb-4 flex-wrap" style={{ opacity: 0 }}>
              {story.stats.map((s, si) => (
                <div key={si} className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="font-display font-bold text-[24px] text-lime leading-none">{s.split(' ')[0]}</p>
                    <p className="font-display text-[12px] text-muted">{s.split(' ').slice(1).join(' ') || '\u00A0'}</p>
                  </div>
                  {si < story.stats.length - 1 && <div className="w-[1px] h-8 bg-ghost" />}
                </div>
              ))}
            </div>

            <div ref={badgeRef} style={{ opacity: 0 }}>
              <span
                className="inline-block px-3 py-1 font-display text-[12px] tracking-[0.08em] uppercase"
                style={{
                  backgroundColor: `${story.zoneColor}1F`,
                  border: `0.5px solid ${story.zoneColor}`,
                  color: story.zoneColor,
                  borderRadius: 4,
                }}
              >
                {story.zone}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[1px] bg-ghost opacity-30" />
    </>
  )
}

export default function Testimonials() {
  return (
    <section className="w-full bg-void">
      <div className="max-w-6xl mx-auto px-6 py-24 pb-12">
        <p className="font-display text-xs text-muted uppercase tracking-[0.15em] mb-2">
          TESTIMONIALS
        </p>
        <h2 className="font-display font-bold text-white leading-none"
          style={{ fontSize: 'clamp(36px,5vw,64px)' }}>
          WHAT OUR
          <br />
          <span className="text-lime">ATHLETES SAY</span>
        </h2>
      </div>

      <div className="w-full">
        {stories.map((story, i) => (
          <StoryBlock key={story.name} story={story} index={i} />
        ))}
      </div>
    </section>
  )
}
