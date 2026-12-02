'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { SectionHeading } from '@/components/home/section-heading'
import { ProductCard } from '@/components/product-card'
import { featuredProducts } from '@/lib/catalog'

export function FeaturedProducts() {
  const { t } = useStore()

  return (
    <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
      <SectionHeading id="featured-heading" title={t.featured} action={{ label: t.viewAll, href: '/shop' }} />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
        {featuredProducts.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-center md:hidden">
        <Link href="/shop" className="inline-flex items-center gap-1 text-sm font-semibold text-primary dark:text-foreground">
          {t.viewAll}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
