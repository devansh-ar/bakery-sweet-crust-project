'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'

function OrderConfirmationContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('id')

  return (
    <div className="max-w-2xl mx-auto px-4 pt-28 pb-16 text-center">
      <div className="bg-white rounded-3xl shadow-sm p-12 border border-cream-200">
        <div className="w-20 h-20 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-sage-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="font-playfair text-4xl font-bold text-brown-500 mb-3">Order Placed!</h1>
        <p className="text-brown-200 mb-2 text-lg">
          Thank you for your order. We&apos;ll start preparing it right away.
        </p>
        {orderId && (
          <p className="text-sm text-brown-100 mb-8">
            Order ID: {orderId}
          </p>
        )}
        <Link
          href="/"
          className="inline-block bg-sage-500 hover:bg-sage-600 text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="text-center pt-32">Loading...</div>}>
      <OrderConfirmationContent />
    </Suspense>
  )
}
