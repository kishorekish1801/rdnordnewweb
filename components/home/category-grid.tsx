'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, LayoutGrid } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { SectionHeading } from '@/components/home/section-heading'
import { categories } from '@/lib/catalog'

export function CategoryGrid() {
  const { t, locale } = useStore()

  return (
    <section aria-labelledby="categories-heading" className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      <SectionHeading id="categories-heading" title={t.shopByCategory} />
      <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-8 lg:overflow-visible">
        {categories.map((c) => (
          <li key={c.slug} className="w-32 shrink-0 snap-start sm:w-36 lg:w-auto">
            <Link
              href={`/category/${c.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <span className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 12vw, 9rem" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="px-2 py-2.5 text-center text-sm font-medium group-hover:text-primary">{c.name[locale]}</span>
            </Link>
          </li>
        ))}
        <li className="w-32 shrink-0 snap-start sm:w-36 lg:w-auto">
          <Link
            href="/shop"
            className="group flex h-full min-h-36 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
          >
            <LayoutGrid className="size-8 text-primary dark:text-foreground" strokeWidth={1.5} aria-hidden="true" />
            <span className="flex items-center gap-1 text-sm font-medium group-hover:text-primary">
              {t.viewAll}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  )
}
