import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-sage-600 text-white pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🧁</span>
              <span className="text-2xl font-playfair font-bold text-white">
                Sweet Crust
              </span>
            </Link>
            <p className="text-sage-200 text-sm leading-relaxed">
              Handcrafted baked goods made with love and the finest ingredients,
              delivered fresh to your door.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair font-semibold text-lg mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              <Link href="/" className="text-sage-200 hover:text-white text-sm transition-colors">Home</Link>
              <Link href="/#menu" className="text-sage-200 hover:text-white text-sm transition-colors">Menu</Link>
              <Link href="/#about" className="text-sage-200 hover:text-white text-sm transition-colors">About Us</Link>
              <Link href="/cart" className="text-sage-200 hover:text-white text-sm transition-colors">Cart</Link>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-playfair font-semibold text-lg mb-4">Products</h4>
            <div className="flex flex-col gap-2.5">
              <span className="text-sage-200 text-sm">Artisan Cakes</span>
              <span className="text-sage-200 text-sm">Fresh Pastries</span>
              <span className="text-sage-200 text-sm">Sourdough Bread</span>
              <span className="text-sage-200 text-sm">Cookies & More</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair font-semibold text-lg mb-4">Contact</h4>
            <div className="flex flex-col gap-2.5 text-sage-200 text-sm">
              <p>123 Bakery Lane</p>
              <p>Bengaluru, India</p>
              <p>hello@sweetcrust.com</p>
              <p>+91 98765 43210</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-sage-500 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sage-300 text-sm">
              &copy; {new Date().getFullYear()} Sweet Crust Bakery. All rights reserved.
            </p>
            <div className="flex gap-4">
              <span className="text-sage-300 hover:text-white text-sm cursor-pointer transition-colors">Privacy</span>
              <span className="text-sage-300 hover:text-white text-sm cursor-pointer transition-colors">Terms</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
