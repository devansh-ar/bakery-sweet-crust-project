'use client'

import { useCart } from '@/context/CartContext'
import CartItem from '@/components/CartItem'
import Link from 'next/link'

export default function CartPage() {
  const { items, cartTotal, clearCart, loaded } = useCart()

  if (!loaded) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32">
        <p className="text-center text-brown-200">Loading cart...</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pt-28 pb-16">
      <h1 className="font-playfair text-4xl font-bold text-brown-500 mb-8">
        Shopping Cart
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl shadow-sm">
          <div className="text-5xl mb-4">🛒</div>
          <p className="text-brown-200 text-lg mb-4">Your cart is empty</p>
          <Link
            href="/#menu"
            className="inline-block bg-sage-500 hover:bg-sage-600 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Browse Menu
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-6">
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>

          <div className="bg-white rounded-3xl shadow-sm p-8">
            <div className="flex justify-between items-center text-xl font-bold mb-6">
              <span className="font-playfair text-brown-500">Total</span>
              <span className="text-sage-600">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={clearCart}
                className="px-6 py-3 border border-cream-300 rounded-full hover:bg-cream-200 transition-colors text-brown-300 text-sm font-medium"
              >
                Clear Cart
              </button>
              <Link
                href="/checkout"
                className="flex-1 bg-sage-500 hover:bg-sage-600 text-white text-center font-semibold py-3 rounded-full transition-colors text-sm"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
