import { createClient } from '@/lib/supabaseServer'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('role')
    .eq('id', session.user.id)
    .single()

  if (profile?.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { data: orders, error } = await supabaseAdmin
    .from('orders')
    .select('*, order_items(*)')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(orders)
}

export async function POST(request) {
  const body = await request.json()
  const { customer_name, customer_email, delivery_address, items } = body

  if (!customer_name || !customer_email || !delivery_address || !items?.length) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // Fetch product prices from DB (never trust client-side prices)
  const productIds = items.map((item) => item.product_id)
  const { data: products, error: productsError } = await supabaseAdmin
    .from('products')
    .select('id, name, price')
    .in('id', productIds)

  if (productsError || !products?.length) {
    return NextResponse.json({ error: 'Invalid products' }, { status: 400 })
  }

  const productMap = {}
  for (const p of products) {
    productMap[p.id] = p
  }

  // Calculate server-side total
  let total = 0
  const orderItems = []
  for (const item of items) {
    const product = productMap[item.product_id]
    if (!product) {
      return NextResponse.json({ error: `Product ${item.product_id} not found` }, { status: 400 })
    }
    const lineTotal = product.price * item.quantity
    total += lineTotal
    orderItems.push({
      product_id: product.id,
      product_name: product.name,
      price: product.price,
      quantity: item.quantity,
    })
  }

  // Get user_id if logged in
  let userId = null
  try {
    const supabase = createClient()
    const { data: { session } } = await supabase.auth.getSession()
    userId = session?.user?.id || null
  } catch {}

  // Create order
  const { data: order, error: orderError } = await supabaseAdmin
    .from('orders')
    .insert({
      customer_name,
      customer_email,
      delivery_address,
      total,
      user_id: userId,
    })
    .select()
    .single()

  if (orderError) {
    return NextResponse.json({ error: orderError.message }, { status: 500 })
  }

  // Create order items
  const itemsWithOrderId = orderItems.map((item) => ({
    ...item,
    order_id: order.id,
  }))

  const { error: itemsError } = await supabaseAdmin
    .from('order_items')
    .insert(itemsWithOrderId)

  if (itemsError) {
    return NextResponse.json({ error: itemsError.message }, { status: 500 })
  }

  return NextResponse.json({ order }, { status: 201 })
}
