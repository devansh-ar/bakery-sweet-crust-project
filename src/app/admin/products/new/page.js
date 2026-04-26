'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminProductForm from '@/components/AdminProductForm'

export default function NewProductPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (formData) => {
    setLoading(true)
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to create product')
      }

      router.push('/admin')
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Product</h2>
      <AdminProductForm onSubmit={handleSubmit} loading={loading} />
    </div>
  )
}
