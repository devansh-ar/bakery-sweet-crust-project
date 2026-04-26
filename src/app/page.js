import { createClient } from '@/lib/supabaseServer'
import HomeContent from '@/components/HomeContent'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const supabase = createClient()
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('is_available', true)
    .order('created_at', { ascending: false })

  return <HomeContent products={products || []} />
}
