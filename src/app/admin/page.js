'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function AdminProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    const res = await fetch('/api/products')
    const data = await res.json()
    setProducts(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id))
    }
  }

  if (loading) {
    return <p className="text-brown-200">Loading products...</p>
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-cream-200">
      <table className="w-full">
        <thead className="bg-cream-100">
          <tr>
            <th className="text-left px-5 py-3 text-xs font-semibold text-brown-300 uppercase tracking-wider">Image</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-brown-300 uppercase tracking-wider">Name</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-brown-300 uppercase tracking-wider">Category</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-brown-300 uppercase tracking-wider">Price</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-brown-300 uppercase tracking-wider">Status</th>
            <th className="text-right px-5 py-3 text-xs font-semibold text-brown-300 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-cream-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-cream-50 transition-colors">
              <td className="px-5 py-3">
                <img
                  src={product.image_url || '/placeholder-cake.png'}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded-xl"
                />
              </td>
              <td className="px-5 py-3 font-medium text-brown-500 text-sm">{product.name}</td>
              <td className="px-5 py-3 text-brown-200 capitalize text-sm">{product.category}</td>
              <td className="px-5 py-3 text-sage-600 font-semibold text-sm">
                ${Number(product.price).toFixed(2)}
              </td>
              <td className="px-5 py-3">
                <span
                  className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                    product.is_available
                      ? 'bg-sage-100 text-sage-600'
                      : 'bg-red-50 text-red-500'
                  }`}
                >
                  {product.is_available ? 'Available' : 'Hidden'}
                </span>
              </td>
              <td className="px-5 py-3 text-right">
                <Link
                  href={`/admin/products/${product.id}/edit`}
                  className="text-sage-500 hover:text-sage-700 font-medium text-sm mr-4"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="text-red-400 hover:text-red-600 font-medium text-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {products.length === 0 && (
        <p className="text-center text-brown-200 py-8">No products yet.</p>
      )}
    </div>
  )
}
