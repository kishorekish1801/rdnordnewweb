'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Plus, Check } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useStore } from '@/components/providers/store-provider'
import { categoryName, type Item } from '@/lib/shop'
import { shopText } from '@/lib/shop-language'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
export function ItemCard({
  p,
  list = false,
  detail = false,
  related = false,
}: {
  related?: boolean
  p: Item
  list?: boolean
  detail?: boolean
}) {
  const { addToCart, isWishlisted, toggleWishlist, price, locale } = useStore(),
    [added, setAdded] = useState(false)
  const name = p.name[locale],
    t = (text: string) => shopText(locale, text)
  const saved = isWishlisted(p.id)
  useEffect(() => {
    if (added) {
      const t = setTimeout(() => setAdded(false), 1400)
      return () => clearTimeout(t)
    }
  }, [added])
  return (
    <article
      className={cn(
        'group relative overflow-hidden rounded-xl border bg-card shadow-sm',
        !list && !detail && 'flex flex-col',
        list && 'flex',
        detail && 'mx-auto max-w-4xl sm:flex',
      )}
    >
      <Link
        href={'/shop/product/' + p.slug}
        className={cn(
          'relative block overflow-hidden bg-secondary',
          list
            ? 'w-[34%] max-w-52 shrink-0'
            : detail
              ? 'aspect-square sm:w-1/2'
              : 'aspect-[1.15]',
        )}
      >
        <Image
          src={p.image}
          alt={name}
          fill
          sizes="(min-width:1024px) 310px,50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {p.badge && (
          <span className="absolute left-3 top-3 rounded-md bg-primary px-2 py-1 text-[9px] font-bold tracking-[.12em] text-white uppercase">
            {t(p.badge)}
          </span>
        )}
      </Link>
      <button
        aria-label={t('Wishlist') + ': ' + name}
        aria-pressed={saved}
        onClick={() => toggleWishlist(p.id)}
        className="absolute right-3 top-3 grid size-9 max-sm:size-11 place-items-center rounded-full bg-card/95 shadow-sm"
      >
        <Heart size={16} className={saved ? 'fill-primary text-primary' : ''} />
      </button>
      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col p-4 sm:p-5',
          list && 'pr-12',
          detail && 'justify-center sm:p-8',
        )}
      >
        <p className="text-[9px] font-semibold tracking-[.14em] text-muted-foreground uppercase">
          {t(categoryName(p.category))}
        </p>
        <h2 className="mt-1 [overflow-wrap:anywhere] font-serif text-xl leading-tight sm:text-2xl">
          <Link href={'/shop/product/' + p.slug}>{name}</Link>
        </h2>
        <p className="mt-2 text-sm font-semibold text-primary">
          {related ? `${p.priceSek} SEK` : price(p.priceSek)}{' '}
          {p.originalPrice && (
            <>
              <del>{price(p.originalPrice)}</del> −
              {Math.round(100 * (1 - p.priceSek / p.originalPrice))}%
            </>
          )}
        </p>
        {detail && (
          <p className="my-4 text-sm">
            {t(p.material)} · {t(p.colour)} · {t(p.type)}
          </p>
        )}
        <div aria-hidden="true" className="min-h-4 flex-1" />
        <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
          <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <i
              className={cn(
                'size-1.5 rounded-full',
                p.availability === 'In Stock' ? 'bg-primary' : 'bg-gold',
              )}
            />
            {t(p.availability)}
          </span>
          {related ? (
            <Link
              href={'/shop/product/' + p.slug}
              className="text-xs font-semibold text-primary underline underline-offset-4"
            >
              {locale === 'sv' ? 'Visa produkt' : 'View Product'}
            </Link>
          ) : (
            <Button
              disabled={!['Made to Order', 'In Stock'].includes(p.availability)}
              variant="outline"
              size="sm"
              className="max-w-full max-sm:min-h-11 max-sm:whitespace-normal"
              aria-label={t('Add to Cart') + ': ' + name}
              onClick={() => {
                addToCart(p.id)
                setAdded(true)
              }}
            >
              {added ? <Check /> : <Plus />}
              {t(added ? 'Added' : 'Add to Cart')}
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}
