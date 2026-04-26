-- =============================================
-- Online Bakery App - Supabase Database Setup
-- Run this in your Supabase SQL Editor
-- =============================================

-- 1. Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Service role full access on profiles" ON profiles
  FOR ALL USING (auth.role() = 'service_role');

-- Auto-create profile on sign-up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'customer');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  image_url TEXT,
  category TEXT DEFAULT 'other',
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read products" ON products
  FOR SELECT USING (true);

CREATE POLICY "Service role manage products" ON products
  FOR ALL USING (auth.role() = 'service_role');

-- 3. Orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  total NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'delivered')),
  user_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Anyone can insert orders" ON orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Service role full access on orders" ON orders
  FOR ALL USING (auth.role() = 'service_role');

-- 4. Order items table
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  product_name TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Read own order items" ON order_items
  FOR SELECT USING (
    order_id IN (SELECT id FROM orders WHERE user_id = auth.uid())
  );

CREATE POLICY "Anyone can insert order items" ON order_items
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Service role full access on order_items" ON order_items
  FOR ALL USING (auth.role() = 'service_role');

-- 5. Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', true);

CREATE POLICY "Anyone can view product images" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "Service role can upload product images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Service role can update product images" ON storage.objects
  FOR UPDATE USING (bucket_id = 'product-images');

CREATE POLICY "Service role can delete product images" ON storage.objects
  FOR DELETE USING (bucket_id = 'product-images');

-- 6. Seed sample products
INSERT INTO products (name, description, price, image_url, category) VALUES
  ('Chocolate Cake', 'Rich and moist chocolate cake with dark chocolate ganache frosting', 32.99, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', 'cakes'),
  ('Croissant', 'Buttery, flaky French croissant baked fresh every morning', 4.50, 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400', 'pastries'),
  ('Sourdough Bread', 'Artisan sourdough bread with a crispy crust and tangy flavor', 8.99, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', 'bread'),
  ('Blueberry Muffin', 'Soft and fluffy muffin loaded with fresh blueberries', 3.99, 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400', 'pastries'),
  ('Red Velvet Cupcake', 'Classic red velvet cupcake with cream cheese frosting', 5.50, 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400', 'cakes'),
  ('Cinnamon Roll', 'Warm cinnamon roll with vanilla glaze, made from scratch', 6.99, 'https://images.unsplash.com/photo-1509365390695-33aee754301f?w=400', 'pastries'),
  ('Baguette', 'Traditional French baguette with a golden crust', 5.99, 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400', 'bread'),
  ('Strawberry Cheesecake', 'Creamy New York style cheesecake topped with fresh strawberries', 38.99, 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400', 'cakes');

-- To make a user admin, run:
-- UPDATE profiles SET role = 'admin' WHERE email = 'your-admin@email.com';
