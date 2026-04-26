'use client'

import { useEffect, useState } from 'react'

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/orders')
      .then((res) => res.json())
      .then((data) => {
        setOrders(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return <p className="text-brown-200">Loading orders...</p>
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-cream-200">
        <div className="text-4xl mb-3">📦</div>
        <p className="text-brown-200">No orders yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="bg-white rounded-2xl shadow-sm p-6 border border-cream-200">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="font-playfair font-semibold text-brown-500">{order.customer_name}</p>
              <p className="text-sm text-brown-200">{order.customer_email}</p>
              <p className="text-sm text-brown-200 mt-1">{order.delivery_address}</p>
            </div>
            <div className="text-right">
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full ${
                  order.status === 'pending'
                    ? 'bg-peach-100 text-peach-400'
                    : order.status === 'confirmed'
                    ? 'bg-blue-50 text-blue-600'
                    : 'bg-sage-100 text-sage-600'
                }`}
              >
                {order.status}
              </span>
              <p className="text-xl font-bold text-sage-600 mt-2">
                ${Number(order.total).toFixed(2)}
              </p>
              <p className="text-xs text-brown-100 mt-1">
                {new Date(order.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
          {order.order_items?.length > 0 && (
            <div className="border-t border-cream-200 pt-3 mt-3">
              <p className="text-xs font-semibold text-brown-300 uppercase tracking-wider mb-2">Items</p>
              {order.order_items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm text-brown-200 py-0.5">
                  <span>
                    {item.product_name} x {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
