'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminProductForm from '@/components/AdminProductForm'

export default function EditProductPage() {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const params = useParams()

  useEffect(() => {
    fetch(`/api/products/${params.id}`)
      .then((res) => res.json())
      .then(setProduct)
  }, [params.id])

  const handleSubmit = async (formData) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/products/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to update product')
      }

      router.push('/admin')
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!product) {
    return <p className="text-gray-500">Loading product...</p>
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit Product</h2>
      <AdminProductForm product={product} onSubmit={handleSubmit} loading={loading} />
    </div>
  )
}
