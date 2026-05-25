'use client'

import { Suspense, useEffect, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'

const authErrors: Record<string, string> = {
  'Invalid login credentials': 'Invalid email or password. Please try again.',
  'Email not confirmed': 'Please confirm your email address before signing in.',
  'User already registered': 'An account with this email already exists.',
  'Password should be at least 6 characters': 'Password must be at least 6 characters.',
  'Invalid path specified in request URL': 'Authentication configuration error. Please contact support.',
}

function mapError(msg: string): string {
  for (const [key, val] of Object.entries(authErrors)) {
    if (msg.toLowerCase().includes(key.toLowerCase())) return val
  }
  if (msg.includes('supabase') || msg.includes('URL') || msg.includes('key')) {
    return 'Authentication service not configured. Please check your .env file.'
  }
  return msg
}

export { mapError }

function AuthHandlerInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const exchanged = useRef(false)

  useEffect(() => {
    if (exchanged.current) return
    const code = searchParams.get('code')
    const errorParam = searchParams.get('error')

    if (errorParam) {
      exchanged.current = true
      router.replace('/login')
      return
    }

    if (!code) return
    exchanged.current = true

    const exchange = async () => {
      if (!supabase) return
      const { error } = await supabase.auth.exchangeCodeForSession(code)
      if (error) {
        console.error('Auth code exchange failed:', error.message)
        router.replace('/login')
      } else {
        router.replace('/')
      }
    }

    exchange()
  }, [searchParams, router])

  return null
}

export default function AuthHandler() {
  return (
    <Suspense fallback={null}>
      <AuthHandlerInner />
    </Suspense>
  )
}
