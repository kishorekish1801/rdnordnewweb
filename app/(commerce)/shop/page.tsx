import { Collection } from '@/components/shop/collection'
import { ShopIntro, Promotions } from '@/components/shop/editorial'
export const metadata = {
  title: 'Shop the Collection | RD NORDFAB',
  description:
    'Discover Nordic 3D printed collectibles, home decor and functional designs from RD NORDFAB.',
}
export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  return (
    <main className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
      <ShopIntro />
      <Collection key={category} category={category} />
      <Promotions />
    </main>
  )
}
