'use client'

import ProductCard from './ProductCard'

export default function ProductGrid({ products }) {
  if (!products?.length) {
    return (
      <p className="text-center text-brown-200 py-12 font-poppins">
        No products available at the moment.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
