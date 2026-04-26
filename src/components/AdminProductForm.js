'use client'

import { useState } from 'react'
import ImageUpload from './ImageUpload'

export default function AdminProductForm({ product, onSubmit, loading }) {
  const [form, setForm] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || '',
    image_url: product?.image_url || '',
    category: product?.category || 'other',
    is_available: product?.is_available ?? true,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ ...form, price: parseFloat(form.price) })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
      <div>
        <label className="block text-sm font-medium text-brown-400 mb-1">
          Product Name
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-brown-400 mb-1">
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-brown-400 mb-1">
          Price ($)
        </label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
          className="w-full px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-brown-400 mb-1">
          Category
        </label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm bg-white"
        >
          <option value="cakes">Cakes</option>
          <option value="pastries">Pastries</option>
          <option value="bread">Bread</option>
          <option value="cookies">Cookies</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-brown-400 mb-1">
          Product Image
        </label>
        <ImageUpload
          currentUrl={form.image_url}
          onUpload={(url) => setForm((prev) => ({ ...prev, image_url: url }))}
        />
        <input
          type="text"
          name="image_url"
          value={form.image_url}
          onChange={handleChange}
          placeholder="Or paste image URL directly"
          className="w-full mt-2 px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="is_available"
          checked={form.is_available}
          onChange={handleChange}
          className="rounded border-cream-300 text-sage-500 focus:ring-sage-300"
        />
        <label className="text-sm text-brown-400">Available for sale</label>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-sage-500 hover:bg-sage-600 text-white font-semibold px-8 py-3 rounded-full transition-colors disabled:opacity-50 text-sm"
      >
        {loading ? 'Saving...' : product ? 'Update Product' : 'Add Product'}
      </button>
    </form>
  )
}
