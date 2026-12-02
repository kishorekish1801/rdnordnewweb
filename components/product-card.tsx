'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Check, Heart, ShoppingCart } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import type { Product } from '@/lib/catalog'
import { cn } from '@/lib/utils'

export function ProductCard({ product }: { product: Product }) {
  const { t, locale, price, addToCart, toggleWishlist, isWishlisted } = useStore()
  const [justAdded, setJustAdded] = useState(false)
  const wished = isWishlisted(product.id)
  const name = product.name[locale]

  useEffect(() => {
    if (!justAdded) return
    const id = window.setTimeout(() => setJustAdded(false), 1500)
    return () => window.clearTimeout(id)
  }, [justAdded])

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden bg-secondary">
        <Image src={product.image} alt={name} fill sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </Link>

      <button
        type="button"
        onClick={() => toggleWishlist(product.id)}
        aria-pressed={wished}
        aria-label={`${wished ? t.removeFromWishlist : t.addToWishlist}: ${name}`}
        className="absolute right-2.5 top-2.5 flex size-8 items-center justify-center rounded-full bg-card/90 shadow-sm transition hover:scale-110"
      >
        <Heart className={cn('size-4', wished ? 'fill-primary text-primary' : 'text-foreground/70')} />
      </button>

      <div className="flex flex-1 items-end justify-between gap-2 p-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium">
            <Link href={`/product/${product.slug}`} className="hover:text-primary">
              {name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm font-bold text-primary dark:text-gold">{price(product.priceSek)}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            addToCart(product.id)
            setJustAdded(true)
          }}
          aria-label={`${t.addToCart}: ${name}`}
          className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition hover:bg-brand-deep active:scale-95"
        >
          {justAdded ? <Check className="size-4" /> : <ShoppingCart className="size-4" />}
        </button>
        <span className="sr-only" aria-live="polite">
          {justAdded ? `${t.added}: ${name}` : ''}
        </span>
      </div>
    </article>
  )
}
