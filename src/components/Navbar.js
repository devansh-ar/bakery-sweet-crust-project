'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const { cartCount } = useCart()
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single()
          .then(({ data }) => setRole(data?.role))
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setUser(session?.user ?? null)
        if (session?.user) {
          const { data } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', session.user.id)
            .single()
          setRole(data?.role)
        } else {
          setRole(null)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setRole(null)
    router.push('/')
    router.refresh()
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-3xl">🧁</span>
            <span className="text-2xl font-playfair font-bold text-sage-600">
              Sweet Crust
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-brown-400 hover:text-sage-600 transition-colors font-medium text-sm"
            >
              Home
            </Link>
            <Link
              href="/#menu"
              className="text-brown-400 hover:text-sage-600 transition-colors font-medium text-sm"
            >
              Menu
            </Link>
            <Link
              href="/#about"
              className="text-brown-400 hover:text-sage-600 transition-colors font-medium text-sm"
            >
              About
            </Link>
            <Link
              href="/#testimonials"
              className="text-brown-400 hover:text-sage-600 transition-colors font-medium text-sm"
            >
              Reviews
            </Link>

            {role === 'admin' && (
              <Link
                href="/admin"
                className="text-brown-400 hover:text-sage-600 transition-colors font-medium text-sm"
              >
                Admin
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              className="relative p-2 rounded-full hover:bg-sage-100 transition-colors"
            >
              <svg className="w-6 h-6 text-brown-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-peach-300 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <button
                onClick={handleLogout}
                className="hidden md:block bg-sage-500 hover:bg-sage-600 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="hidden md:block bg-sage-500 hover:bg-sage-600 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Sign In
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-sage-100 transition-colors"
            >
              <svg className="w-6 h-6 text-brown-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white rounded-2xl mt-2 p-4 shadow-xl border border-sage-100">
            <div className="flex flex-col gap-3">
              <Link href="/" onClick={() => setMenuOpen(false)} className="text-brown-400 hover:text-sage-600 font-medium py-2">Home</Link>
              <Link href="/#menu" onClick={() => setMenuOpen(false)} className="text-brown-400 hover:text-sage-600 font-medium py-2">Menu</Link>
              <Link href="/#about" onClick={() => setMenuOpen(false)} className="text-brown-400 hover:text-sage-600 font-medium py-2">About</Link>
              {role === 'admin' && (
                <Link href="/admin" onClick={() => setMenuOpen(false)} className="text-brown-400 hover:text-sage-600 font-medium py-2">Admin</Link>
              )}
              {user ? (
                <button onClick={() => { handleLogout(); setMenuOpen(false) }} className="bg-sage-500 text-white py-2 rounded-full font-medium">Logout</button>
              ) : (
                <Link href="/login" onClick={() => setMenuOpen(false)} className="bg-sage-500 text-white py-2 rounded-full font-medium text-center">Sign In</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
