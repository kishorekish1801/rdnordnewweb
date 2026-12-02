'use client'
import Link from 'next/link'
import { useState } from 'react'
import {
  Check,
  ChevronRight,
  Heart,
  Layers3,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useStore } from '@/components/providers/store-provider'
import { Gallery } from './gallery'
import { Reviews } from './reviews'
import { catalog, categoryName, type Item } from '@/lib/shop'
import { shopText } from '@/lib/shop-language'
import { ItemCard } from '@/components/shop/item-card'
import { cn } from '@/lib/utils'
const swatches: Record<string, string> = {
  Green: '#246443',
  White: '#fff',
  Black: '#252525',
  Multicolour: 'conic-gradient(#b64436,#deb24c,#557c5f,#5188ac,#b64436)',
}
export function ProductDetails({ p }: { p: Item }) {
  const { locale, t, isWishlisted, toggleWishlist, addToCart } = useStore()
  const sv = locale === 'sv',
    tr = (en: string, sw: string) => (sv ? sw : en),
    word = (s: string) => shopText(locale, s),
    name = p.name[locale],
    category = word(categoryName(p.category)),
    saved = isWishlisted(p.id),
    buyable = ['Made to Order', 'In Stock'].includes(p.availability)
  const [qty, setQty] = useState(1),
    [notice, setNotice] = useState('')
  const related = catalog
    .filter((x) => x.id !== p.id)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4)
  function score(x: Item) {
    return (
      Number(x.category === p.category) * 3 +
      Number(x.type === p.type) * 2 +
      Number(x.material === p.material)
    )
  }
  const manufacture = tr('3D printing', '3D-utskrift')
  const specRows = [
    [tr('Material', 'Material'), p.material],
    [tr('Colour', 'Färg'), word(p.colour)],
    [tr('Manufacturing method', 'Tillverkningsmetod'), manufacture],
    [tr('Product type', 'Produkttyp'), word(p.type)],
  ]
  return (
    <main className="mx-auto max-w-7xl px-4 pb-12 sm:px-7 lg:px-10">
      <nav
        aria-label={tr('Breadcrumb', 'Brödsmulor')}
        className="flex flex-wrap items-center gap-2 py-5 text-xs text-muted-foreground"
      >
        <Link href="/">{t.nav.home}</Link>
        <ChevronRight size={12} />
        <Link href="/shop">{t.nav.shop}</Link>
        <ChevronRight size={12} />
        <Link href={'/category/' + p.category}>{category}</Link>
        <ChevronRight size={12} />
        <span aria-current="page" className="text-foreground">
          {name}
        </span>
      </nav>
      <div className="grid items-start gap-7 md:grid-cols-[1.05fr_1fr] lg:gap-14">
        <Gallery name={name} src={p.image} sv={sv} />
        <section className="min-w-0 sm:py-2">
          <p className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.2em] text-primary">
            <span className="h-px w-6 bg-gold" />
            {category}
          </p>
          <h1 className="my-3 font-serif text-[clamp(2.6rem,4.5vw,4.75rem)] leading-[1.05] tracking-[-.045em]">
            {name}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-2xl font-semibold tracking-tight text-primary">
              {p.priceSek} <span className="text-base">SEK</span>
            </p>
            {p.originalPrice && p.originalPrice > p.priceSek && (
              <>
                <del>{p.originalPrice} SEK</del>
                <span>
                  −{Math.round(100 * (1 - p.priceSek / p.originalPrice))}%
                </span>
              </>
            )}
            <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs">
              <span
                className={cn(
                  'size-1.5 rounded-full',
                  p.availability === 'Made to Order'
                    ? 'bg-gold'
                    : 'bg-muted-foreground',
                )}
              />
              {word(p.availability)}
            </span>
          </div>
          <p className="my-5 max-w-xl text-sm leading-relaxed text-muted-foreground lg:text-base">
            {p.description[locale]}
          </p>
          <div className="flex flex-wrap gap-x-12 gap-y-4 border-y py-5">
            {[
              [tr('Material', 'Material'), p.material],
              [tr('Colour', 'Färg'), word(p.colour)],
            ].map(([label, value], i) => (
              <fieldset key={label}>
                <legend className="mb-2 text-xs font-semibold">{label}</legend>
                <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-primary/60 bg-card px-3 text-sm has-focus-visible:ring-2">
                  <input
                    type="radio"
                    name={'config-' + i}
                    checked
                    readOnly
                    value={value}
                    className="sr-only"
                  />
                  {i ? (
                    <span
                      aria-hidden
                      className="size-4 rounded-full border"
                      style={{ background: swatches[p.colour] }}
                    />
                  ) : (
                    <Layers3 size={15} />
                  )}{' '}
                  {value}
                  <Check size={12} className="text-primary" />
                </label>
              </fieldset>
            ))}
          </div>
          <p className="mb-2 mt-5 text-xs font-semibold">
            {tr('Quantity', 'Antal')}
          </p>
          <div className="flex items-center gap-2">
            <div className="flex h-12 shrink-0 items-center rounded-full border bg-card">
              <button
                aria-label={tr('Decrease quantity', 'Minska antal')}
                disabled={qty <= 1}
                onClick={() => setQty(qty - 1)}
                className="grid size-9 place-items-center disabled:opacity-35"
              >
                <Minus size={14} />
              </button>
              <output
                aria-live="polite"
                className="min-w-4 text-center text-sm"
              >
                {qty}
              </output>
              <button
                aria-label={tr('Increase quantity', 'Öka antal')}
                disabled={qty >= 99}
                onClick={() => setQty(qty + 1)}
                className="grid size-9 place-items-center disabled:opacity-35"
              >
                <Plus size={14} />
              </button>
            </div>
            <Button
              disabled={!buyable}
              className="h-12 flex-1 rounded-full"
              onClick={() => {
                if (buyable) {
                  addToCart(p.id, qty)
                  setNotice(
                    `${qty} × ${name} · ${tr('Added to cart', 'Tillagd i varukorgen')}`,
                  )
                }
              }}
            >
              <ShoppingBag />
              {word('Add to Cart')}
            </Button>
            <Button
              variant="outline"
              className="size-12 rounded-full"
              aria-label={tr('Wishlist', 'Önskelista') + ': ' + name}
              aria-pressed={saved}
              onClick={() => toggleWishlist(p.id)}
            >
              <Heart className={saved ? 'fill-primary text-primary' : ''} />
            </Button>
          </div>
          <div role="status">
            {notice && (
              <p className="mt-3 rounded-lg bg-accent p-3 text-sm text-accent-foreground">
                {notice} ·{' '}
                <Link href="/cart" className="underline">
                  {tr('View cart', 'Visa varukorg')}
                </Link>
              </p>
            )}
          </div>
        </section>
      </div>
      <section className="my-10 grid gap-5 border-t pt-8 md:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="text-xs uppercase tracking-[.18em] text-muted-foreground">
            RD NORDFAB
          </p>
          <h2 className="mt-2 font-serif text-3xl">
            {tr('Product details', 'Produktdetaljer')}
          </h2>
        </div>
        <div>
          {[
            [
              tr('Product Description', 'Produktbeskrivning'),
              p.description[locale],
            ],
            [
              tr('Technical Specifications', 'Tekniska specifikationer'),
              <table key="spec" className="w-full text-left text-sm">
                <caption className="sr-only">{name}</caption>
                <tbody>
                  {specRows.map(([k, v]) => (
                    <tr className="border-t" key={k}>
                      <th scope="row" className="py-2 pr-3 font-medium">
                        {k}
                      </th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>,
            ],
            [
              tr('Material & Manufacturing', 'Material och tillverkning'),
              `${manufacture} · ${p.material} · ${word(p.colour)}`,
            ],
            [
              tr('Shipping & Delivery', 'Frakt och leverans'),
              tr(
                'Delivery timing depends on the destination and production status. No live delivery estimate is available.',
                'Leveranstiden beror på destination och produktionsstatus. Ingen leveransprognos i realtid finns.',
              ),
            ],
            [
              tr('Returns & Support', 'Returer och support'),
              tr(
                'Contact RD NORDFAB for return instructions before sending an item back.',
                'Kontakta RD NORDFAB för returinstruktioner innan du skickar tillbaka en vara.',
              ),
            ],
          ].map(([label, body]) => (
            <details key={String(label)} className="group border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-medium">
                {label}
                <Plus size={16} className="group-open:rotate-45" />
              </summary>
              <div className="pb-4 text-sm leading-relaxed text-muted-foreground">
                {body}
              </div>
            </details>
          ))}
        </div>
      </section>
      <Reviews reviews={[]} sv={sv} />
      <section className="border-t pt-8">
        <h2 className="mb-6 font-serif text-3xl">
          {tr('You May Also Like', 'Du kanske också gillar')}
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {related.map((x) => (
            <ItemCard key={x.id} p={x} related />
          ))}
        </div>
      </section>
    </main>
  )
}
