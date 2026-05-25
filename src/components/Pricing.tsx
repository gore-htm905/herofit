'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '@/lib/gsap'

const plans = [
  {
    name: 'STARTER',
    price: '49',
    period: '/month',
    features: ['Gym Access 6AM-10PM', '3 Classes per Week', 'Locker Room Access', 'Basic Assessment'],
    accent: '#5606CE',
    popular: false,
  },
  {
    name: 'ELITE',
    price: '99',
    period: '/month',
    features: ['24/7 Unlimited Access', 'All Classes Included', '1 Personal Training Session/Week', 'Recovery Zone Access', 'Nutrition Consultation', 'Priority Booking'],
    accent: '#84A031',
    popular: true,
  },
  {
    name: 'LEGEND',
    price: '199',
    period: '/month',
    features: ['Everything in Elite', 'Unlimited PT Sessions', 'Cryotherapy & Compression', 'VIP Locker + Parking', 'Guest Passes (4/month)', 'Exclusive Events Access'],
    accent: '#5606CE',
    popular: false,
  },
]

export default function Pricing() {
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null)
  const glitchRefs = useRef<(HTMLHeadingElement | null)[]>([])

  const handleGlitch = (i: number) => {
    const el = glitchRefs.current[i]
    if (!el) return
    gsap.to(el, {
      keyframes: [
        { textShadow: '-2px 0 rgba(132,160,49,0.6), 2px 0 rgba(86,6,206,0.6)', duration: 0.05 },
        { textShadow: '2px 0 rgba(132,160,49,0.6), -2px 0 rgba(86,6,206,0.6)', duration: 0.05 },
        { textShadow: '-1px 0 rgba(132,160,49,0.3), 1px 0 rgba(86,6,206,0.3)', duration: 0.05 },
        { textShadow: '0 0 0 transparent', duration: 0.1 },
      ],
    })
  }

  return (
    <section id="pricing" className="relative w-full py-28 overflow-hidden bg-void">
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-purple blur-[120px] opacity-[0.04] animate-pulse pointer-events-none" style={{ animationDuration: '12s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-lime blur-[100px] opacity-[0.03] animate-pulse pointer-events-none" style={{ animationDuration: '15s', animationDelay: '2s' }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <p className="font-display text-xs text-muted uppercase tracking-[0.15em] mb-2 text-center">
          MEMBERSHIP
        </p>
        <h2 className="font-display font-bold text-white text-center leading-none mb-14"
          style={{ fontSize: 'clamp(36px,5vw,56px)' }}>
          CHOOSE YOUR
          <br />
          <span className="text-lime">PATH</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className="relative border border-ghost px-8 py-10 flex flex-col backdrop-blur-xl transition-all duration-300"
              style={{
                borderRadius: 12,
                backgroundColor: hoveredPlan === i ? 'rgba(14,14,18,0.95)' : 'rgba(14,14,18,0.7)',
                transform: hoveredPlan === i ? 'translateY(-4px)' : undefined,
                borderColor: hoveredPlan === i ? plan.accent : undefined,
              }}
              onMouseEnter={() => { setHoveredPlan(i); if (i === 1) handleGlitch(i) }}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime text-void px-4 py-1">
                  <span className="font-display text-[10px] font-bold uppercase tracking-[0.15em]">MOST POPULAR</span>
                </div>
              )}

              <h3
                ref={(el) => { glitchRefs.current[i] = el }}
                className="font-display font-bold text-2xl text-white tracking-[0.08em] mb-1"
              >
                {plan.name}
              </h3>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-display font-bold text-5xl text-white">${plan.price}</span>
                <span className="font-body text-sm text-muted">{plan.period}</span>
              </div>

              <div className="flex-1 space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: plan.accent }} />
                    <span className="font-body text-sm text-muted">{feat}</span>
                  </div>
                ))}
              </div>

              <motion.a
                href="#join"
                className="inline-flex items-center justify-center h-12 w-full font-display font-bold text-xs tracking-[0.1em] uppercase transition-all duration-300"
                style={{
                  borderRadius: 4,
                  backgroundColor: plan.popular ? '#84A031' : 'transparent',
                  color: plan.popular ? '#030304' : '#7A7A8A',
                  border: plan.popular ? 'none' : '1px solid #1E1E26',
                }}
                whileHover={{
                  scale: 1.01,
                  boxShadow: plan.popular ? '0 0 24px rgba(132,160,49,0.3)' : '0 0 16px rgba(132,160,49,0.1)',
                  borderColor: plan.popular ? undefined : '#84A031',
                  color: plan.popular ? '#030304' : '#84A031',
                }}
                whileTap={{ scale: 0.98 }}
              >
                JOIN {plan.name}
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
