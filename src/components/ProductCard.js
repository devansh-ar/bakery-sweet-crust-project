'use client'

import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-cream-300/50">
      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden bg-cream-200">
        <Image
          src={product.image_url || '/placeholder-cake.png'}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-sage-600 text-xs font-semibold px-3 py-1 rounded-full capitalize">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-playfair text-lg font-semibold text-brown-500 mb-1">
          {product.name}
        </h3>
        <p className="text-brown-200 text-sm mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-sage-600 font-bold text-xl">
              ${Number(product.price).toFixed(2)}
            </span>
          </div>
          <button
            onClick={handleAdd}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              added
                ? 'bg-sage-500 text-white scale-95'
                : 'bg-sage-100 text-sage-600 hover:bg-sage-500 hover:text-white hover:shadow-lg hover:shadow-sage-200'
            }`}
          >
            {added ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
