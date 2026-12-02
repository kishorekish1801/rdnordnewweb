'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { Logo } from '@/components/site/logo'
import { categories, products } from '@/lib/catalog'
import { cn } from '@/lib/utils'

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] }

export function SiteHeader() {
  const { t, locale, cartCount, wishlist, price } = useStore()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)

  const nav: NavItem[] = [
    { label: t.nav.home, href: '/' },
    {
      label: t.nav.shop,
      href: '/shop',
      children: [{ label: t.nav.allProducts, href: '/shop' }, ...categories.map((c) => ({ label: c.name[locale], href: `/category/${c.slug}` }))],
    },
    { label: t.nav.customPrint, href: '/custom-print' },
    {
      label: t.nav.prototype,
      href: '/prototype',
      children: [
        { label: t.nav.prototypeParts, href: '/prototype' },
        { label: t.nav.workingPrototypes, href: '/prototype#working' },
        { label: t.nav.engineering, href: '/prototype#engineering' },
      ],
    },
    { label: t.nav.robotics, href: '/robotics' },
    { label: t.nav.business, href: '/business' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.contact, href: '/contact' },
  ]

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products.filter((p) => p.name.en.toLowerCase().includes(q) || p.name.sv.toLowerCase().includes(q)).slice(0, 6)
  }, [query])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false)
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="-ml-2 flex size-10 items-center justify-center rounded-md lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={t.nav.menu}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
          <Logo />
        </div>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {nav.map((item) => (
              <li key={item.href + item.label} className="group relative">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'relative flex items-center gap-1 px-2.5 py-2 text-sm font-medium transition-colors hover:text-primary',
                    isActive(item.href) && 'text-primary after:absolute after:inset-x-2.5 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-primary',
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="min-w-56 rounded-xl border border-border bg-popover p-2 shadow-lg">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((o) => !o)}
            aria-expanded={searchOpen}
            aria-controls="site-search"
            aria-label={t.nav.search}
            className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
          >
            <Search className="size-[1.35rem]" />
          </button>
          <Link href="/account" aria-label={t.nav.account} className="hidden size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary sm:flex">
            <User className="size-[1.35rem]" />
          </Link>
          <Link href="/wishlist" aria-label={`${t.nav.wishlist} (${wishlist.length})`} className="relative flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary">
            <Heart className="size-[1.35rem]" />
            {wishlist.length > 0 && <CountBadge count={wishlist.length} />}
          </Link>
          <Link href="/cart" aria-label={`${t.nav.cart} (${cartCount})`} className="relative flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary">
            <ShoppingCart className="size-[1.35rem]" />
            <CountBadge count={cartCount} />
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div id="site-search" className="border-t border-border bg-background">
          <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
            <label htmlFor="site-search-input" className="sr-only">
              {t.nav.search}
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                ref={searchRef}
                id="site-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                className="h-12 w-full rounded-full border border-input bg-card pl-12 pr-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            {query.trim() && (
              <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-card" aria-live="polite">
                {results.length === 0 ? (
                  <li className="px-4 py-3 text-sm text-muted-foreground">{t.nav.noResults}</li>
                ) : (
                  results.map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.slug}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-secondary">
                        <Image src={p.image} alt="" width={44} height={44} className="size-11 rounded-md bg-secondary object-cover" />
                        <span className="flex-1 text-sm font-medium">{p.name[locale]}</span>
                        <span className="text-sm font-semibold text-primary">{price(p.priceSek)}</span>
                      </Link>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>
        </div>
      )}

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <ul className="flex flex-col px-4 py-3">
            {nav.map((item) => (
              <li key={item.href + item.label} className="border-b border-border/60 last:border-0">
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-base font-medium">
                      {item.label}
                      <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <ul className="mb-3 grid grid-cols-2 gap-1">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} onClick={() => setMenuOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} onClick={() => setMenuOpen(false)} className={cn('block py-3.5 text-base font-medium', isActive(item.href) && 'text-primary')}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link href="/account" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 py-3.5 text-base font-medium">
                <User className="size-5" aria-hidden="true" />
                {t.nav.account}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}

function CountBadge({ count }: { count: number }) {
  return (
    <span className="absolute right-0.5 top-0.5 flex min-w-[1.15rem] items-center justify-center rounded-full bg-primary px-1 text-[0.65rem] font-bold leading-[1.15rem] text-primary-foreground">
      {count}
    </span>
  )
}
