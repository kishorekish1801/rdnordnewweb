'use client'
import { useState } from 'react'
import {
  LayoutGrid,
  Puzzle,
  Lamp,
  Archive,
  Landmark,
  Cog,
  Plane,
  Bot,
  Search,
  List,
  X,
  ChevronDown,
  ArrowDown,
} from 'lucide-react'
import { categories } from '@/lib/catalog'
import {
  categoryName,
  groupKeys,
  initialFilters,
  matching,
  sorts,
  unavailableRanking,
  type Filters,
} from '@/lib/shop'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { FilterPanel } from './filter-panel'
import { ItemCard } from './item-card'
import { useShopText } from './use-shop-text'
const icons = [LayoutGrid, Puzzle, Lamp, Archive, Landmark, Cog, Plane, Bot]
const pageSize = 8
export function Collection({ category }: { category?: string }) {
  const t = useShopText()
  const [filters, setFilters] = useState<Filters>({
    ...initialFilters,
    category: categories.some((c) => c.slug === category) ? [category!] : [],
  })
  const [query, setQuery] = useState(''),
    [sort, setSort] = useState(sorts[0]),
    [list, setList] = useState(false),
    [limit, setLimit] = useState(pageSize)
  const items = matching(filters, query, sort),
    visible = items.slice(0, limit)
  function apply(next: Filters, clearQuery = false) {
    setFilters(next)
    setLimit(pageSize)
    if (clearQuery) setQuery('')
  }
  function reset() {
    apply(initialFilters, true)
  }
  const chips = groupKeys.flatMap((k) =>
    filters[k].map((v) => ({
      key: k + v,
      label: t(k === 'category' ? categoryName(v) : v),
      remove: () =>
        apply({ ...filters, [k]: filters[k].filter((x) => x !== v) }),
    })),
  )
  if (filters.min !== initialFilters.min || filters.max !== initialFilters.max)
    chips.push({
      key: 'price',
      label: `${filters.min}–${filters.max} SEK`,
      remove: () =>
        apply({ ...filters, min: initialFilters.min, max: initialFilters.max }),
    })
  return (
    <section aria-label={t('Product collection')}>
      <div
        className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto border-b px-1 py-5 lg:justify-between"
        aria-label={t('Shop by category')}
      >
        {['', ...categories.map((c) => c.slug)].map((c, i) => {
          const Icon = icons[i],
            active = c
              ? filters.category.length === 1 && filters.category[0] === c
              : !filters.category.length
          return (
            <button
              key={c}
              aria-pressed={active}
              onClick={() => apply({ ...filters, category: c ? [c] : [] })}
              className={cn(
                'flex min-h-10 max-sm:min-h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors',
                active
                  ? 'border-primary bg-primary text-white'
                  : 'bg-card hover:bg-accent',
              )}
            >
              <Icon size={15} />
              {t(c ? categoryName(c) : 'All Products')}
            </button>
          )
        })}
      </div>
      <div className="my-5 flex flex-wrap items-center gap-2.5">
        <div className="mr-auto flex flex-wrap items-baseline gap-3 max-lg:w-full">
          <h2 className="font-serif text-3xl tracking-tight">
            {t(
              filters.category.length === 1
                ? categoryName(filters.category[0])
                : 'All Products',
            )}
          </h2>
          <span aria-live="polite" className="text-xs text-muted-foreground">
            {visible.length < items.length
              ? `${visible.length} ${t('of')} `
              : ''}
            {items.length} {t(items.length === 1 ? 'product' : 'products')}
          </span>
        </div>
        <label className="flex h-9 min-w-0 items-center gap-2 rounded-lg border bg-card px-3 text-muted-foreground max-sm:h-11 max-sm:w-full">
          <Search size={15} />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setLimit(pageSize)
            }}
            placeholder={t('Search products') + '…'}
            aria-label={t('Search products')}
            className="min-w-0 flex-1 bg-transparent text-xs sm:w-32"
          />
        </label>
        <FilterPanel count={chips.length} filters={filters} apply={apply} />
        <label className="relative flex h-9 max-sm:h-11 items-center rounded-lg border bg-card px-3 text-xs">
          <span className="mr-1 text-muted-foreground">{t('Sort')}:</span>
          <select
            aria-label={t('Sort products')}
            className="max-w-[8.5rem] cursor-pointer appearance-none bg-transparent pr-5 max-sm:max-w-[6rem]"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value)
              setLimit(pageSize)
            }}
          >
            {sorts.map((s) => {
              const reason = unavailableRanking(s)
              return (
                <option key={s} value={s} disabled={!!reason}>
                  {t(s)}
                  {reason ? ' — ' + t(reason) : ''}
                </option>
              )
            })}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2"
            size={14}
          />
        </label>
        <div className="flex h-9 max-sm:h-11 items-center rounded-lg border bg-card p-0.5">
          {[false, true].map((v) => (
            <button
              key={String(v)}
              onClick={() => setList(v)}
              aria-label={t(v ? 'List view' : 'Grid view')}
              aria-pressed={list === v}
              className={cn(
                'grid size-8 max-sm:size-10 place-items-center rounded-md',
                list === v
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground',
              )}
            >
              {v ? <List size={16} /> : <LayoutGrid size={16} />}
            </button>
          ))}
        </div>
      </div>
      {(chips.length > 0 || query) && (
        <div className="mb-4 flex flex-wrap gap-2">
          {chips.map((c) => (
            <button
              key={c.key}
              aria-label={t('Remove') + ' ' + c.label}
              className="flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-xs max-sm:min-h-11"
              onClick={c.remove}
            >
              {c.label}
              <X size={12} />
            </button>
          ))}
          <button
            onClick={reset}
            className="px-2 text-xs underline max-sm:min-h-11"
          >
            {t('Clear All')}
          </button>
        </div>
      )}
      <div
        className={cn(
          'grid gap-4 lg:gap-5',
          !list && 'grid-cols-2 lg:grid-cols-4',
        )}
      >
        {visible.map((p) => (
          <ItemCard key={p.id} p={p} list={list} />
        ))}
      </div>
      {!items.length && (
        <div className="rounded-xl border bg-card px-4 py-12 text-center">
          <h3 className="font-serif text-2xl">{t('No matching products')}</h3>
          <p className="my-3 text-sm text-muted-foreground">
            {t('Try a different category, search term or price range.')}
          </p>
          <Button variant="outline" onClick={reset}>
            {t('Reset search and filters')}
          </Button>
        </div>
      )}
      {items.length > limit && (
        <div className="mt-7 text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setLimit(limit + pageSize)}
          >
            {t('Load more products')}
            <ArrowDown />
          </Button>
        </div>
      )}
    </section>
  )
}
