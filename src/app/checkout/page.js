'use client'

import { useCart } from '@/context/CartContext'
import OrderForm from '@/components/OrderForm'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items, cartTotal, clearCart, loaded } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  if (!loaded) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32">
        <p className="text-center text-brown-200">Loading...</p>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 pt-28 pb-16 text-center">
        <h1 className="font-playfair text-4xl font-bold text-brown-500 mb-4">Checkout</h1>
        <p className="text-brown-200 mb-6">Your cart is empty.</p>
        <Link href="/#menu" className="text-sage-600 hover:text-sage-700 font-medium">
          Browse our menu
        </Link>
      </div>
    )
  }

  const handleSubmit = async (formData) => {
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          items: items.map((item) => ({
            product_id: item.product.id,
            quantity: item.quantity,
          })),
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to place order')
      }

      const { order } = await res.json()
      clearCart()
      router.push(`/order-confirmation?id=${order.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-28 pb-16">
      <h1 className="font-playfair text-4xl font-bold text-brown-500 mb-8">Checkout</h1>

      <div className="bg-white rounded-3xl shadow-sm p-6 mb-6 border border-cream-200">
        <h2 className="font-playfair font-semibold text-lg text-brown-500 mb-3">Order Summary</h2>
        {items.map((item) => (
          <div key={item.product.id} className="flex justify-between text-sm py-1.5">
            <span className="text-brown-300">
              {item.product.name} x {item.quantity}
            </span>
            <span className="text-brown-400 font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="border-t border-cream-200 mt-3 pt-3 flex justify-between font-bold">
          <span className="text-brown-500">Total</span>
          <span className="text-sage-600">${cartTotal.toFixed(2)}</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm p-6 border border-cream-200">
        <h2 className="font-playfair font-semibold text-lg text-brown-500 mb-4">Delivery Details</h2>
        {error && (
          <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-xl">{error}</p>
        )}
        <OrderForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  )
}
