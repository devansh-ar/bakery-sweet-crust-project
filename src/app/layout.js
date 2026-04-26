import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { CartProvider } from '@/context/CartContext'

export const metadata = {
  title: 'Sweet Crust Bakery | Artisan Baked Goods',
  description: 'Handcrafted baked goods made with love. From crusty artisan breads to decadent celebration cakes.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-poppins antialiased min-h-screen flex flex-col bg-cream-100">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
