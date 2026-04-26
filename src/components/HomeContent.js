'use client'

import { useState } from 'react'
import ProductCard from './ProductCard'
import Link from 'next/link'

const categories = ['All', 'Cakes', 'Pastries', 'Bread', 'Cookies']

const features = [
  {
    icon: '🌾',
    title: 'Fresh Ingredients',
    desc: 'We source only the finest organic ingredients from local farmers and trusted suppliers.',
  },
  {
    icon: '👨‍🍳',
    title: 'Expert Bakers',
    desc: 'Our team of passionate bakers brings decades of experience to every creation.',
  },
  {
    icon: '🚚',
    title: 'Fast Delivery',
    desc: 'Warm, fresh baked goods delivered right to your doorstep within hours.',
  },
]

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Food Blogger',
    text: 'The chocolate cake from Sweet Crust is absolutely divine! Best bakery in town, hands down.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    rating: 5,
  },
  {
    name: 'James Peterson',
    role: 'Regular Customer',
    text: 'Their croissants remind me of the ones I had in Paris. Perfectly flaky and buttery every single time.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Event Planner',
    text: 'Sweet Crust never disappoints! I order their cakes for all my events and clients always love them.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    rating: 5,
  },
]

export default function HomeContent({ products }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? products
      : products.filter(
          (p) => p.category?.toLowerCase() === activeCategory.toLowerCase()
        )

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-sage-100/80 via-cream-100 to-peach-50" />

        {/* Floating decorative elements */}
        <div className="absolute top-20 left-10 w-3 h-3 bg-peach-300 rounded-full opacity-60 animate-float" />
        <div className="absolute top-40 right-20 w-2 h-2 bg-sage-400 rounded-full opacity-50 animate-float-slow" />
        <div className="absolute bottom-32 left-1/4 w-4 h-4 bg-peach-200 rounded-full opacity-40 animate-float" />
        <div className="absolute top-60 left-1/3 w-2 h-2 bg-sage-300 rounded-full opacity-30 animate-float-slow" />
        <div className="absolute bottom-20 right-1/3 w-3 h-3 bg-cream-400 rounded-full opacity-50 animate-float" />

        {/* Leaf decorations */}
        <div className="absolute top-16 right-10 text-4xl opacity-20 animate-float-slow">🍃</div>
        <div className="absolute bottom-20 left-16 text-3xl opacity-15 animate-float">🌿</div>
        <div className="absolute top-1/3 left-8 text-2xl opacity-10 animate-float-slow">🌸</div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="animate-fade-in-up">
              <div className="inline-block bg-sage-100 text-sage-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                🌿 Artisan Bakery Since 2020
              </div>
              <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold text-brown-500 leading-tight mb-6">
                Flavor in Every
                <span className="text-sage-500 italic"> Golden </span>
                Delicious Pastry!
              </h1>
              <p className="text-brown-200 text-lg leading-relaxed mb-8 max-w-lg font-poppins">
                Handcrafted with love using the finest ingredients.
                From crusty artisan breads to decadent celebration cakes,
                every bite tells our story.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/#menu"
                  className="bg-sage-500 hover:bg-sage-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-sage-200 text-sm"
                >
                  Order Now
                </Link>
                <Link
                  href="/#about"
                  className="border-2 border-sage-300 text-sage-600 hover:bg-sage-50 font-semibold px-8 py-3.5 rounded-full transition-all duration-300 text-sm"
                >
                  Learn More
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12">
                <div>
                  <p className="font-playfair text-3xl font-bold text-sage-600">50+</p>
                  <p className="text-brown-200 text-sm">Products</p>
                </div>
                <div className="w-px bg-cream-300" />
                <div>
                  <p className="font-playfair text-3xl font-bold text-sage-600">10k+</p>
                  <p className="text-brown-200 text-sm">Happy Customers</p>
                </div>
                <div className="w-px bg-cream-300" />
                <div>
                  <p className="font-playfair text-3xl font-bold text-sage-600">4.9</p>
                  <p className="text-brown-200 text-sm">Star Rating</p>
                </div>
              </div>
            </div>

            {/* Right: Hero Image Collage */}
            <div className="relative hidden lg:block">
              <div className="relative w-full h-[550px]">
                {/* Main large image */}
                <div className="absolute top-0 right-0 w-80 h-80 rounded-[2rem] overflow-hidden shadow-2xl animate-float-slow z-10">
                  <img
                    src="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600"
                    alt="Assorted pastries"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Secondary image */}
                <div className="absolute bottom-12 left-0 w-64 h-64 rounded-[2rem] overflow-hidden shadow-xl animate-float z-20">
                  <img
                    src="https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400"
                    alt="Cupcakes"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Small accent image */}
                <div className="absolute top-40 left-20 w-40 h-40 rounded-2xl overflow-hidden shadow-lg animate-float-slow z-30 border-4 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1509365390695-33aee754301f?w=300"
                    alt="Cinnamon rolls"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Decorative badge */}
                <div className="absolute bottom-0 right-12 bg-white rounded-2xl p-4 shadow-lg z-40">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-peach-100 rounded-full flex items-center justify-center text-2xl">
                      🎂
                    </div>
                    <div>
                      <p className="font-playfair font-bold text-brown-500">Fresh Daily</p>
                      <p className="text-brown-200 text-xs">Baked every morning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z" fill="#FDF8F0" />
          </svg>
        </div>
      </section>

      {/* ===== CATEGORIES + MENU ===== */}
      <section id="menu" className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sage-500 font-semibold text-sm uppercase tracking-wider">Our Menu</span>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-brown-500 mt-3 mb-4">
              This Baking Season
            </h2>
            <p className="text-brown-200 max-w-2xl mx-auto leading-relaxed">
              Explore our handcrafted selection of artisan baked goods, made fresh daily
              with premium ingredients and timeless recipes.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-sage-500 text-white shadow-lg shadow-sage-200'
                    : 'bg-white text-brown-300 hover:bg-sage-50 hover:text-sage-600 border border-cream-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filtered?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center text-brown-200 py-12">
              No {activeCategory.toLowerCase()} items available right now.
            </p>
          )}
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section id="about" className="py-20 bg-white relative">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-5xl opacity-10">🌸</div>
        <div className="absolute bottom-10 right-10 text-5xl opacity-10">🍃</div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image */}
            <div className="relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=700"
                  alt="Baker at work"
                  className="w-full h-[450px] object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 bg-sage-500 text-white rounded-2xl p-6 shadow-xl max-w-[200px]">
                <p className="font-playfair text-4xl font-bold">6+</p>
                <p className="text-sage-100 text-sm mt-1">Years of baking excellence</p>
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <span className="text-sage-500 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
              <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-brown-500 mt-3 mb-6">
                What Makes Our Bakery Special
              </h2>
              <p className="text-brown-200 leading-relaxed mb-10">
                At Sweet Crust, we believe every bite should be a moment of pure joy.
                Our commitment to quality and tradition sets us apart.
              </p>

              <div className="space-y-8">
                {features.map((feature, i) => (
                  <div key={i} className="flex gap-5 items-start">
                    <div className="w-14 h-14 bg-sage-100 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-playfair font-semibold text-lg text-brown-500 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-brown-200 text-sm leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED BANNER ===== */}
      <section className="py-16 bg-gradient-to-r from-sage-500 to-sage-600 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-white/5 rounded-full" />
        <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-white/5 rounded-full" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-3">
                Don&apos;t Miss Our Special Offers!
              </h2>
              <p className="text-sage-100 max-w-lg">
                Order now and get free delivery on your first purchase. Fresh baked goods
                straight to your doorstep.
              </p>
            </div>
            <Link
              href="/#menu"
              className="bg-white text-sage-600 hover:bg-cream-100 font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-xl text-sm whitespace-nowrap"
            >
              Shop Now →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sage-500 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-brown-500 mt-3 mb-4">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-cream-200"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-peach-300 text-lg">★</span>
                  ))}
                </div>
                <p className="text-brown-300 leading-relaxed mb-6 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-brown-500 text-sm">{t.name}</p>
                    <p className="text-brown-200 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER / CTA ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-peach-50 via-cream-100 to-sage-50 rounded-[2rem] p-12 relative overflow-hidden">
            <div className="absolute top-4 left-8 text-3xl opacity-20">🌸</div>
            <div className="absolute bottom-4 right-8 text-3xl opacity-20">🍪</div>

            <span className="text-sage-500 font-semibold text-sm uppercase tracking-wider">Stay Connected</span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-brown-500 mt-3 mb-4">
              Get Fresh Updates & Offers
            </h2>
            <p className="text-brown-200 mb-8 max-w-lg mx-auto">
              Be the first to know about new arrivals, seasonal specials, and exclusive discounts.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-full border border-cream-300 focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none text-sm"
              />
              <button className="bg-sage-500 hover:bg-sage-600 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:shadow-lg text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
