'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import Preloader from '@/components/Preloader'
import Nav from '@/components/Nav'
import HeroSection from '@/components/HeroSection'
import StatsBar from '@/components/StatsBar'
import ParallaxRow from '@/components/ParallaxRow'
import WhyHeroFitExists from '@/components/WhyHeroFitExists'
import HeroFitMethod from '@/components/HeroFitMethod'
import VideoStrip from '@/components/VideoStrip'
import ZonesGrid from '@/components/ZonesGrid'
import GymEnvironment from '@/components/GymEnvironment'
import WhoTrainsHere from '@/components/WhoTrainsHere'
import PerformanceHUD from '@/components/PerformanceHUD'
import TransformSection from '@/components/TransformSection'
import Schedule from '@/components/Schedule'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  const router = useRouter()
  const [sessionChecked, setSessionChecked] = useState(false)
  const [preloaderDone, setPreloaderDone] = useState(false)

  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (!session) {
          router.replace('/login')
          return
        }
      } catch {
        // allow access if auth is not configured
      }
      setSessionChecked(true)
    }
    checkSession()
  }, [router])

  if (!sessionChecked) {
    return <Preloader onComplete={() => {}} />
  }

  return (
    <>
      <AnimatePresence>
        {!preloaderDone && (
          <Preloader onComplete={() => setPreloaderDone(true)} />
        )}
      </AnimatePresence>

      {preloaderDone && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="min-h-screen"
        >
          <Nav />
          <main>
            <HeroSection />
            <StatsBar />
            <ParallaxRow />
            <WhyHeroFitExists />
            <HeroFitMethod />
            <VideoStrip />
            <ZonesGrid />
            <GymEnvironment />
            <WhoTrainsHere />
            <PerformanceHUD />
            <TransformSection />
            <Schedule />
            <Testimonials />
            <Pricing />
            <FinalCTA />
          </main>
          <Footer />
        </motion.div>
      )}
    </>
  )
}
