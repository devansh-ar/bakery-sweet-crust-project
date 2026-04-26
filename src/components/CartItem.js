'use client'

import { useCart } from '@/context/CartContext'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()
  const { product, quantity } = item

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-cream-200">
      <img
        src={product.image_url || '/placeholder-cake.png'}
        alt={product.name}
        className="w-20 h-20 object-cover rounded-xl"
      />
      <div className="flex-1">
        <h3 className="font-playfair font-semibold text-brown-500">{product.name}</h3>
        <p className="text-sage-600 font-medium text-sm">
          ${Number(product.price).toFixed(2)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(product.id, quantity - 1)}
          className="w-8 h-8 rounded-full bg-cream-200 hover:bg-cream-300 flex items-center justify-center font-bold text-brown-400 transition-colors"
        >
          -
        </button>
        <span className="w-8 text-center font-medium text-brown-500">{quantity}</span>
        <button
          onClick={() => updateQuantity(product.id, quantity + 1)}
          className="w-8 h-8 rounded-full bg-cream-200 hover:bg-cream-300 flex items-center justify-center font-bold text-brown-400 transition-colors"
        >
          +
        </button>
      </div>
      <p className="w-20 text-right font-semibold text-brown-500">
        ${(product.price * quantity).toFixed(2)}
      </p>
      <button
        onClick={() => removeFromCart(product.id)}
        className="text-brown-100 hover:text-red-400 transition-colors ml-1"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  )
}
