import { redirect, notFound } from 'next/navigation'
import { categories } from '@/lib/catalog'
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!categories.some((c) => c.slug === slug)) notFound()
  redirect('/shop?category=' + slug)
}
