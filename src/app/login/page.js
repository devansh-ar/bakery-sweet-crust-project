'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-16">
      <div className="bg-white rounded-3xl shadow-lg p-10 w-full max-w-md border border-cream-200">
        <div className="text-center mb-8">
          <span className="text-4xl mb-3 block">🧁</span>
          <h1 className="font-playfair text-3xl font-bold text-brown-500">
            Welcome Back
          </h1>
          <p className="text-brown-200 text-sm mt-2">Sign in to your account</p>
        </div>

        {error && (
          <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-xl">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-brown-400 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brown-400 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
              placeholder="Your password"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-sage-500 hover:bg-sage-600 text-white font-semibold py-3.5 rounded-full transition-colors disabled:opacity-50 text-sm"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-brown-200 mt-6">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-sage-600 hover:text-sage-700 font-semibold">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  )
}
