# Sweet Crust Bakery — Online Bakery App

A full-stack online bakery application where customers can browse artisan baked goods, add items to cart, and place orders for delivery. Includes a complete admin panel for managing products and orders.

**Live Demo:** 

---

## Features

### Customer-Facing
- **Product Catalog** — Browse bakery items with category filtering (Cakes, Pastries, Bread, Cookies)
- **Shopping Cart** — Add/remove items, adjust quantities, view running total
- **Checkout Flow** — Order form with name, email, and delivery address
- **Order Confirmation** — Order ID and success screen after placing an order
- **Responsive Design** — Works seamlessly on mobile, tablet, and desktop

### Admin Panel (`/admin`)
- **Product Management** — Add, edit, and delete products with image upload
- **Order Dashboard** — View all customer orders with item details and status
- **Protected Routes** — Middleware-based authentication, only admins can access

### Authentication
- **User Registration & Login** — Email/password auth via Supabase Auth
- **Role-Based Access** — Separate customer and admin roles stored in the database
- **Session Management** — Persistent sessions with cookie-based auth

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router) |
| **Language** | JavaScript (ES6+) |
| **Database** | [Supabase](https://supabase.com/) (PostgreSQL) |
| **Authentication** | Supabase Auth |
| **File Storage** | Supabase Storage |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## Project Structure

```
src/
├── app/
│   ├── page.js                          # Home — hero, catalog, testimonials
│   ├── layout.js                        # Root layout with providers
│   ├── cart/page.js                     # Shopping cart
│   ├── checkout/page.js                 # Checkout form
│   ├── order-confirmation/page.js       # Order success page
│   ├── login/page.js                    # Login
│   ├── register/page.js                 # Registration
│   ├── admin/
│   │   ├── page.js                      # Admin — product list
│   │   ├── products/new/page.js         # Add new product
│   │   ├── products/[id]/edit/page.js   # Edit product
│   │   └── orders/page.js              # View all orders
│   └── api/
│       ├── products/route.js            # GET/POST products
│       ├── products/[id]/route.js       # GET/PUT/DELETE single product
│       ├── orders/route.js              # GET/POST orders
│       └── upload/route.js              # Image upload to Supabase Storage
├── components/                          # Reusable UI components
├── context/CartContext.js               # Cart state management (React Context)
├── lib/                                 # Supabase client configs (browser, server, admin)
└── middleware.js                        # Admin route protection
```

---

## Database Schema

Four tables with Row Level Security (RLS):

| Table | Purpose |
|-------|---------|
| `profiles` | User roles (customer/admin), auto-created on sign-up via trigger |
| `products` | Bakery items — name, description, price, image URL, category |
| `orders` | Customer orders — contact info, delivery address, total, status |
| `order_items` | Line items per order — product name/price snapshot, quantity |

---

## Getting Started

### Prerequisites
- Node.js 18+
- A free [Supabase](https://supabase.com/) account

### 1. Clone & Install

```bash
git clone https://github.com/your-username/bakery-app.git
cd bakery-app
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → paste and run the contents of [`supabase-setup.sql`](./supabase-setup.sql)
   - This creates all tables, RLS policies, auth trigger, storage bucket, and seeds 8 sample products
3. Go to **Authentication → Providers → Email** → disable **"Confirm email"**

### 3. Environment Variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Find these at **Supabase Dashboard → Settings → API**.

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Create an Admin User

1. Register at `/register`
2. In Supabase SQL Editor, run:
   ```sql
   UPDATE profiles SET role = 'admin' WHERE email = 'your@email.com';
   ```
3. Log in — the **Admin** link appears in the navbar

---

## Deployment (Vercel)

1. Push code to GitHub
2. Import the repository on [vercel.com](https://vercel.com)
3. Add the 3 environment variables in **Vercel → Project Settings → Environment Variables**
4. Deploy
5. Add your Vercel URL to **Supabase → Authentication → URL Configuration → Site URL**

---

## Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| **Server-side price validation** | The API calculates totals from DB prices — never trusts client values |
| **Service-role client for admin ops** | Admin mutations use a server-side Supabase client (bypasses RLS) after verifying the caller's role |
| **Cart in Context + sessionStorage** | Fast, works for guests, order persists to DB at checkout |
| **Price snapshots in order_items** | Historical orders retain original prices even if products are updated |
| **Middleware route protection** | Next.js middleware checks session + admin role before `/admin` pages render |

---

## Approach

I approached this by breaking the project into clear phases:

1. **Database-first** — Designed the schema (profiles, products, orders, order_items) with proper relationships and RLS policies before writing any frontend code
2. **Core flow first** — Built the product catalog → cart → checkout pipeline to have a working e2e flow early
3. **Auth + Admin second** — Added authentication and the admin panel on top of the working base
4. **UI polish last** — Applied the visual design (sage green/cream palette, Playfair Display typography, animations) after all functionality was solid

**Tools used:** Next.js 14, Supabase (Postgres + Auth + Storage), Tailwind CSS, Vercel, Claude Code (AI pair programming)

**Trade-offs:**
- Chose sessionStorage for cart over a DB-backed cart — faster to build, works for guest users, and order data still persists to the database at checkout
- Used Supabase service-role key in API routes instead of complex RLS policies for admin writes — simpler and more debuggable within the time constraint
- Unsplash images for seed data instead of custom uploads — demonstrates the image handling while keeping setup fast

---

Built with Next.js, Supabase, and Tailwind CSS.
