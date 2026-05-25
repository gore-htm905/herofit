'use client'

import { useState, useEffect, useRef, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import Logo from '@/components/Logo'

const slogans = [
  'JOIN THE ELITE',
  'TRAIN WITHOUT LIMITS',
  'BECOME A LEGEND',
  'START YOUR JOURNEY',
]

const bgImages = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200&q=80',
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=1200&q=80',
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80',
]

const ease = [0.16, 1, 0.3, 1] as const

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
}

export default function SignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [sloganIdx, setSloganIdx] = useState(0)
  const [bgIdx, setBgIdx] = useState(0)
  const [emailFocused, setEmailFocused] = useState(false)
  const [passwordFocused, setPasswordFocused] = useState(false)
  const [confirmFocused, setConfirmFocused] = useState(false)
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const si = setInterval(() => setSloganIdx((p) => (p + 1) % slogans.length), 4000)
    return () => clearInterval(si)
  }, [])

  useEffect(() => {
    const bi = setInterval(() => setBgIdx((p) => (p + 1) % bgImages.length), 4000)
    return () => clearInterval(bi)
  }, [])

  useEffect(() => {
    const container = spotlightRef.current
    if (!container) return
    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      container.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      container.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    container.addEventListener('mousemove', onMove)
    return () => container.removeEventListener('mousemove', onMove)
  }, [])

  const [particles, setParticles] = useState<{ width: number; height: number; left: string; top: string; animation: string }[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }).map(() => ({
        width: Math.random() * 2 + 2,
        height: Math.random() * 2 + 2,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animation: `float ${Math.random() * 6 + 4}s ${Math.random() * 3}s infinite alternate`,
      }))
    )
  }, [])

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      setLoading(false)
      return
    }

    try {
      if (!supabase) throw new Error('not_configured')
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin },
      })
      if (signUpError) {
        const msg = signUpError.message
        if (msg.includes('User already registered')) {
          throw new Error('already_exists')
        } else if (msg.includes('Password should be at least')) {
          throw new Error('weak_password')
        } else if (msg.includes('Invalid path')) {
          throw new Error('config_error')
        }
        throw signUpError
      }

      if (data?.user?.identities?.length === 0) {
        setError('An account with this email already exists')
      } else if (data?.user?.confirmation_sent_at) {
        setSuccess(true)
        setTimeout(() => router.push('/login'), 2500)
      } else {
        router.push('/')
        router.refresh()
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Signup failed'
      if (msg === 'not_configured') {
        setError('Authentication service not configured. Check your .env file.')
      } else if (msg === 'already_exists') {
        setError('An account with this email already exists.')
      } else if (msg === 'weak_password') {
        setError('Password must be at least 6 characters.')
      } else if (msg === 'config_error') {
        setError('Authentication configuration error. Please contact support.')
      } else {
        setError(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignup = async () => {
    try {
      if (!supabase) throw new Error('not_configured')
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin },
      })
    } catch {
      setError('Google sign-up failed')
    }
  }

  return (
    <div className="flex flex-col md:flex-row h-dvh w-full bg-void overflow-hidden">
      <div ref={spotlightRef} className="hidden md:flex flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={bgIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${bgImages[bgIdx]})`,
              filter: 'brightness(0.35) saturate(0.6)',
            }}
          />
        </AnimatePresence>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(600px at var(--mx, 50%) var(--my, 50%), rgba(132,160,49,0.08), transparent)',
          }}
        />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-lime"
              style={{
                width: p.width,
                height: p.height,
                left: p.left,
                top: p.top,
                opacity: 0.4,
                animation: p.animation,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-12">
          <Logo size={52} className="mb-8" />

          <AnimatePresence mode="wait">
            <motion.h1
              key={sloganIdx}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.4 }}
              className="font-display font-bold text-lime text-center uppercase leading-tight"
              style={{
                fontSize: 'clamp(32px,5vw,60px)',
                letterSpacing: '0.15em',
              }}
            >
              {slogans[sloganIdx]}
            </motion.h1>
          </AnimatePresence>

          <p className="font-display text-sm text-muted uppercase tracking-[0.2em] mt-auto mb-8">
            NO LIMITS. NO EXCUSES.
          </p>
        </div>
      </div>

      <div
        className="w-full md:w-[45%] lg:w-[40%] min-h-0 flex flex-col justify-center overflow-y-auto"
        style={{
          background: 'rgba(14,14,18,0.85)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderLeft: '0.5px solid #1E1E26',
        }}
      >
        <motion.div
          className="px-6 sm:px-10 py-8 sm:py-12 max-w-sm mx-auto w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <Logo size={36} className="mb-6" />
            <h1 className="font-display font-bold text-4xl text-[#F0F0F0] mb-1">CREATE ACCOUNT</h1>
            <p className="font-body text-sm text-muted">Join the elite performance club</p>
          </motion.div>

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-lime flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#84A031" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 className="font-display text-2xl text-lime mb-2">ACCOUNT CREATED</h2>
              <p className="font-body text-sm text-muted">
                Check your email for a confirmation link, then sign in.
              </p>
              <p className="font-body text-[11px] text-muted mt-4">
                Redirecting to login...
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4">
              <motion.div variants={itemVariants}>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full font-body text-sm text-[#F0F0F0] px-4 py-3.5 outline-none transition-all duration-200"
                    style={{
                      background: 'rgba(26,26,31,0.8)',
                      border: `0.5px solid ${emailFocused ? '#84A031' : '#1E1E26'}`,
                      borderRadius: 6,
                      boxShadow: emailFocused ? '0 0 0 2px rgba(132,160,49,0.15)' : 'none',
                    }}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-[2px] bg-lime rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: emailFocused ? '100%' : '0%' }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="relative">
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full font-body text-sm text-[#F0F0F0] px-4 py-3.5 pr-10 outline-none transition-all duration-200"
                    style={{
                      background: 'rgba(26,26,31,0.8)',
                      border: `0.5px solid ${passwordFocused ? '#84A031' : '#1E1E26'}`,
                      borderRadius: 6,
                      boxShadow: passwordFocused ? '0 0 0 2px rgba(132,160,49,0.15)' : 'none',
                    }}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-[2px] bg-lime rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: passwordFocused ? '100%' : '0%' }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-lime transition-colors z-10"
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="relative">
                <div className="relative">
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full font-body text-sm text-[#F0F0F0] px-4 py-3.5 pr-10 outline-none transition-all duration-200"
                    style={{
                      background: 'rgba(26,26,31,0.8)',
                      border: `0.5px solid ${confirmFocused ? '#84A031' : '#1E1E26'}`,
                      borderRadius: 6,
                      boxShadow: confirmFocused ? '0 0 0 2px rgba(132,160,49,0.15)' : 'none',
                    }}
                    onFocus={() => setConfirmFocused(true)}
                    onBlur={() => setConfirmFocused(false)}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-[2px] bg-lime rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: confirmFocused ? '100%' : '0%' }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-lime transition-colors z-10"
                  >
                    {showConfirm ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </motion.div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-body text-xs"
                  style={{ color: '#EF4444' }}
                >
                  {error}
                </motion.p>
              )}

              <motion.div variants={itemVariants}>
                <motion.button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 font-display font-bold text-xs uppercase tracking-[0.1em] text-void bg-lime hover:bg-lime-dim transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
                  style={{ borderRadius: 4 }}
                  whileHover={{ scale: 1.01, boxShadow: '0 0 24px rgba(132,160,49,0.3)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      CREATING ACCOUNT...
                    </>
                  ) : (
                    'CREATE ACCOUNT'
                  )}
                </motion.button>
              </motion.div>
            </form>
          )}

          {!success && (
            <>
              <motion.div variants={itemVariants} className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-ghost" />
                <span className="font-body text-[11px] text-muted flex-shrink-0">— OR CONTINUE WITH —</span>
                <div className="flex-1 h-px bg-ghost" />
              </motion.div>

              <motion.button
                variants={itemVariants}
                onClick={handleGoogleSignup}
                className="w-full h-11 flex items-center justify-center gap-3 transition-all duration-200"
                style={{
                  background: 'rgba(26,26,31,0.9)',
                  border: '0.5px solid #1E1E26',
                  borderRadius: 4,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#7A7A8A'; e.currentTarget.style.background = 'rgba(26,26,31,1)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#1E1E26'; e.currentTarget.style.background = 'rgba(26,26,31,0.9)' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="font-body text-sm text-[#F0F0F0]">Continue with Google</span>
              </motion.button>

              <motion.div variants={itemVariants} className="flex items-center justify-center mt-8">
                <span className="font-body text-xs text-muted">Already have an account? </span>
                <Link href="/login" className="font-body text-xs text-lime hover:brightness-110 transition-all ml-1">
                  Sign in →
                </Link>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}
