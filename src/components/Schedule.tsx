'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

const classes: Record<string, { name: string; time: string; coach: string; zone: string; color: string; seats: number; total: number }[]> = {
  MON: [
    { name: 'POWER LIFTING', time: '06:00', coach: 'ALEX REID', zone: 'WEIGHTS', color: '#5606CE', seats: 8, total: 12 },
    { name: 'HIIT BURN', time: '07:30', coach: 'MAYA CHEN', zone: 'CARDIO', color: '#84A031', seats: 14, total: 20 },
    { name: 'BOXING TECH', time: '09:00', coach: 'VICTOR CRUZ', zone: 'COMBAT', color: '#EF4444', seats: 6, total: 10 },
    { name: 'AQUA RECOVERY', time: '10:30', coach: 'SARAH WEST', zone: 'AQUA', color: '#0A7AFF', seats: 10, total: 15 },
    { name: 'YOGA FLOW', time: '12:00', coach: 'LENA PARK', zone: 'RECOVERY', color: '#8B5CF6', seats: 18, total: 20 },
  ],
  TUE: [
    { name: 'OLYMPIC LIFT', time: '06:00', coach: 'ALEX REID', zone: 'WEIGHTS', color: '#5606CE', seats: 5, total: 10 },
    { name: 'ENDURANCE RUN', time: '07:30', coach: 'MAYA CHEN', zone: 'CARDIO', color: '#84A031', seats: 16, total: 20 },
    { name: 'SPARRING SESSION', time: '09:00', coach: 'VICTOR CRUZ', zone: 'COMBAT', color: '#EF4444', seats: 4, total: 8 },
    { name: 'STRETCH & MOBILITY', time: '11:00', coach: 'LENA PARK', zone: 'RECOVERY', color: '#8B5CF6', seats: 20, total: 20 },
  ],
  WED: [
    { name: 'DEADLIFT FOCUS', time: '06:00', coach: 'ALEX REID', zone: 'WEIGHTS', color: '#5606CE', seats: 7, total: 12 },
    { name: 'METABOLIC COND', time: '08:00', coach: 'MAYA CHEN', zone: 'CARDIO', color: '#84A031', seats: 12, total: 20 },
    { name: 'AQUA INTERVALS', time: '09:30', coach: 'SARAH WEST', zone: 'AQUA', color: '#0A7AFF', seats: 8, total: 15 },
    { name: 'MEDITATION', time: '12:00', coach: 'LENA PARK', zone: 'RECOVERY', color: '#8B5CF6', seats: 15, total: 20 },
  ],
  THU: [
    { name: 'BENCH & PRESS', time: '06:00', coach: 'ALEX REID', zone: 'WEIGHTS', color: '#5606CE', seats: 9, total: 12 },
    { name: 'CARDIO FUSION', time: '07:30', coach: 'MAYA CHEN', zone: 'CARDIO', color: '#84A031', seats: 18, total: 20 },
    { name: 'KICKBOXING', time: '09:00', coach: 'VICTOR CRUZ', zone: 'COMBAT', color: '#EF4444', seats: 7, total: 10 },
    { name: 'COLD PLUNGE', time: '11:00', coach: 'SARAH WEST', zone: 'AQUA', color: '#0A7AFF', seats: 6, total: 8 },
  ],
  FRI: [
    { name: 'SQUAT PROGRESSION', time: '06:00', coach: 'ALEX REID', zone: 'WEIGHTS', color: '#5606CE', seats: 4, total: 10 },
    { name: 'HIIT MAX', time: '07:30', coach: 'MAYA CHEN', zone: 'CARDIO', color: '#84A031', seats: 20, total: 20 },
    { name: 'BOXING DRILLS', time: '09:00', coach: 'VICTOR CRUZ', zone: 'COMBAT', color: '#EF4444', seats: 8, total: 10 },
    { name: 'AQUA RECOVERY', time: '10:30', coach: 'SARAH WEST', zone: 'AQUA', color: '#0A7AFF', seats: 12, total: 15 },
    { name: 'EVENING YOGA', time: '18:00', coach: 'LENA PARK', zone: 'RECOVERY', color: '#8B5CF6', seats: 16, total: 20 },
  ],
  SAT: [
    { name: 'OPEN GYM', time: '08:00', coach: 'STAFF', zone: 'WEIGHTS', color: '#5606CE', seats: 25, total: 30 },
    { name: 'BOOTCAMP', time: '09:30', coach: 'MAYA CHEN', zone: 'CARDIO', color: '#84A031', seats: 18, total: 25 },
    { name: 'FAMILY AQUA', time: '11:00', coach: 'SARAH WEST', zone: 'AQUA', color: '#0A7AFF', seats: 20, total: 25 },
  ],
  SUN: [
    { name: 'RECOVERY CIRCUIT', time: '09:00', coach: 'LENA PARK', zone: 'RECOVERY', color: '#8B5CF6', seats: 12, total: 15 },
    { name: 'OPEN GYM', time: '10:00', coach: 'STAFF', zone: 'WEIGHTS', color: '#5606CE', seats: 20, total: 30 },
    { name: 'GENTLE FLOW', time: '11:30', coach: 'LENA PARK', zone: 'RECOVERY', color: '#8B5CF6', seats: 18, total: 20 },
  ],
}

export default function Schedule() {
  const [activeDay, setActiveDay] = useState('MON')
  const [showTimetable, setShowTimetable] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const timetableRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (showTimetable) {
      const today = new Date().getDay()
      const dayMap = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
      setActiveDay(dayMap[today])
      setTimeout(() => {
        timetableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 300)
    }
  }, [showTimetable])

  return (
    <section id="classes" ref={sectionRef} className="w-full bg-surface overflow-hidden">
      <div className="relative w-full py-20 flex flex-col items-center justify-center"
        style={{ minHeight: '320px' }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80)',
            filter: 'brightness(0.15)',
          }}
        />
        <div className="relative z-10 text-center px-6">
          <p className="font-display text-xs text-muted uppercase tracking-[0.2em] mb-4">
            WEEKLY SCHEDULE
          </p>
          <h2 className="font-display font-bold text-white leading-none"
            style={{ fontSize: 'clamp(36px,5vw,64px)' }}>
            TRAINING
            <br />
            <span className="text-lime">TIMETABLE</span>
          </h2>
          <p className="font-body text-sm text-muted mt-4 mb-8">
            42 classes per week across 5 training zones
          </p>
          <button
            onClick={() => setShowTimetable(!showTimetable)}
            className="inline-flex items-center justify-center h-12 px-8 bg-lime text-void font-display font-bold text-sm tracking-[0.1em] uppercase hover:bg-lime-dim transition-colors"
            style={{ borderRadius: 4 }}
          >
            {showTimetable ? 'HIDE TIMETABLE \u2191' : 'VIEW TRAINING TIMETABLE \u2192'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showTimetable && (
          <motion.div
            ref={timetableRef}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full"
          >
            <div className="max-w-6xl mx-auto px-6 pb-24 pt-12">
              <div className="flex gap-1 mb-8 overflow-x-auto">
                {days.map((day) => (
                  <button
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`px-5 py-3 font-display font-medium text-sm uppercase tracking-[0.08em] transition-all duration-300 flex-shrink-0 ${
                      activeDay === day
                        ? 'text-lime border-b-2 border-lime'
                        : 'text-muted hover:text-white border-b-2 border-ghost'
                    }`}
                    style={{ borderRadius: 4 }}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDay}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  {classes[activeDay]?.map((cls, i) => (
                    <motion.div
                      key={`${cls.name}-${i}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                      className="relative flex items-center gap-4 border border-ghost px-5 py-4 group hover:bg-[rgba(132,160,49,0.04)] transition-colors"
                      style={{ borderRadius: 6, borderLeft: `3px solid ${cls.color}` }}
                    >
                      <span className="font-display font-bold text-lg text-white min-w-[70px]">{cls.time}</span>
                      <div className="flex-1">
                        <h4 className="font-display font-bold text-sm text-white uppercase tracking-[0.05em]">{cls.name}</h4>
                        <p className="font-body text-[11px] text-muted">{cls.coach} &middot; {cls.zone}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-20 h-1.5 bg-ghost overflow-hidden" style={{ borderRadius: 0 }}>
                          <motion.div
                            className="h-full bg-lime"
                            initial={{ width: 0 }}
                            animate={{ width: `${(cls.seats / cls.total) * 100}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: i * 0.05 }}
                          />
                        </div>
                        <span className="font-body text-[10px] text-muted min-w-[50px]">{cls.seats}/{cls.total}</span>
                      </div>
                      <motion.button
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute right-5 font-display text-[12px] text-lime uppercase tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ borderRadius: 4 }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = 'white' }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = '' }}
                      >
                        BOOK &rarr;
                      </motion.button>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
