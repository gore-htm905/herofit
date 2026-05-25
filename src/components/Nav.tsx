'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Logo from './Logo'

const links = ['ZONES', 'CLASSES', 'PRICING', 'JOIN']

export default function Nav() {
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.9])
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1])

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-100 h-16 px-6 lg:px-12 flex items-center justify-between"
      style={{
        background: bgOpacity.get() === 0
          ? 'transparent'
          : undefined,
      }}
    >
      <motion.div
        className="absolute inset-0 border-b pointer-events-none"
        style={{ borderColor: useTransform(scrollY, [0, 80], ['transparent', 'rgba(30,30,38,1)']) }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'rgba(3,3,4,0.9)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            opacity: bgOpacity,
          }}
        />
      </motion.div>

      <div className="relative z-10 flex items-center justify-between w-full">
        <Logo size={32} />

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="relative font-display font-medium text-sm text-muted hover:text-white transition-colors duration-300 group"
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-lime transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href="#join"
          className="relative z-10 inline-flex items-center justify-center h-10 px-6 bg-lime text-void font-display font-bold text-xs tracking-[0.1em] uppercase hover:bg-lime-dim transition-colors duration-300"
          style={{ borderRadius: 4 }}
        >
          GET STARTED
        </a>
      </div>
    </motion.nav>
  )
}
