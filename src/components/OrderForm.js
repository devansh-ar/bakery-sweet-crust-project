'use client'

import { useState } from 'react'

export default function OrderForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    delivery_address: '',
  })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-brown-400 mb-1">
          Full Name
        </label>
        <input
          type="text"
          name="customer_name"
          value={form.customer_name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
          placeholder="John Doe"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-brown-400 mb-1">
          Email Address
        </label>
        <input
          type="email"
          name="customer_email"
          value={form.customer_email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
          placeholder="john@example.com"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-brown-400 mb-1">
          Delivery Address
        </label>
        <textarea
          name="delivery_address"
          value={form.delivery_address}
          onChange={handleChange}
          required
          rows={3}
          className="w-full px-4 py-3 border border-cream-300 rounded-xl focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
          placeholder="123 Main St, City, State 12345"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-sage-500 hover:bg-sage-600 text-white font-semibold py-3.5 rounded-full transition-colors disabled:opacity-50 text-sm"
      >
        {loading ? 'Placing Order...' : 'Place Order'}
      </button>
    </form>
  )
}
