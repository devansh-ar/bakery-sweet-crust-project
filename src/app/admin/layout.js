'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function AdminLayout({ children }) {
  const pathname = usePathname()

  const links = [
    { href: '/admin', label: 'Products' },
    { href: '/admin/orders', label: 'Orders' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 pt-24 pb-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-playfair text-3xl font-bold text-brown-500">Admin Panel</h1>
        <Link
          href="/admin/products/new"
          className="bg-sage-500 hover:bg-sage-600 text-white font-semibold px-5 py-2.5 rounded-full transition-colors text-sm"
        >
          + Add Product
        </Link>
      </div>
      <div className="flex gap-4 mb-8 border-b border-cream-300">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`pb-3 px-2 font-medium text-sm transition-colors ${
              pathname === link.href
                ? 'text-sage-600 border-b-2 border-sage-500'
                : 'text-brown-200 hover:text-brown-400'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
      {children}
    </div>
  )
}
