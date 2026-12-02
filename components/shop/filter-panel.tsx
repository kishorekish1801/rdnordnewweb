'use client'
import { useState } from 'react'
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetHeader,
  SheetFooter,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { SlidersHorizontal } from 'lucide-react'
import {
  groups,
  groupKeys,
  labels,
  categoryName,
  initialFilters,
  type Filters,
  type Group,
} from '@/lib/shop'
import { useShopText } from './use-shop-text'
export function FilterPanel({
  filters,
  apply,
  count,
}: {
  filters: Filters
  apply: (f: Filters, clearQuery?: boolean) => void
  count: number
}) {
  const t = useShopText()
  const [open, setOpen] = useState(false),
    [draft, setDraft] = useState(filters),
    [mobile, setMobile] = useState(false),
    [clearQuery, setClearQuery] = useState(false)
  function toggle(k: Group, v: string) {
    setDraft((d) => ({
      ...d,
      [k]: d[k].includes(v) ? d[k].filter((x) => x !== v) : [...d[k], v],
    }))
  }
  return (
    <Sheet
      open={open}
      onOpenChange={(v) => {
        if (v) {
          setDraft(filters)
          setClearQuery(false)
          setMobile(window.matchMedia('(max-width:639px)').matches)
        }
        setOpen(v)
      }}
    >
      <SheetTrigger
        render={<Button variant="outline" size="lg" className="max-sm:h-11" />}
      >
        <SlidersHorizontal />
        Filter{count > 0 && ` (${count})`}
      </SheetTrigger>
      <SheetContent
        closeLabel={t('Close')}
        side={mobile ? 'bottom' : 'left'}
        className="max-h-[94dvh] gap-0 sm:max-h-dvh max-sm:rounded-t-2xl"
      >
        <SheetHeader className="border-b p-5">
          <SheetTitle className="font-serif text-2xl">
            {t('Filter products')}
          </SheetTitle>
        </SheetHeader>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-5">
          {groupKeys.map((k) => (
            <div key={k}>
              <fieldset className="border-b py-4">
                <legend className="float-left mb-2 w-full font-semibold">
                  {t(labels[k])}
                </legend>
                <div className="clear-both grid grid-cols-2">
                  {groups[k].map((v) => (
                    <label
                      key={v}
                      className="flex min-h-10 max-sm:min-h-11 cursor-pointer items-center gap-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={draft[k].includes(v)}
                        onChange={() => toggle(k, v)}
                        className="size-4 accent-primary"
                      />
                      {t(k === 'category' ? categoryName(v) : v)}
                    </label>
                  ))}
                </div>
              </fieldset>
              {k === 'category' && (
                <fieldset className="border-b py-4">
                  <legend className="float-left mb-3 w-full font-semibold">
                    {t('Price range (SEK)')}
                  </legend>
                  <div className="clear-both grid grid-cols-2 gap-3">
                    {(['min', 'max'] as const).map((key) => (
                      <label key={key} className="text-xs">
                        {t(key === 'min' ? 'Min price' : 'Max price')}
                        <input
                          type="number"
                          min={initialFilters.min}
                          max={initialFilters.max}
                          value={draft[key]}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              [key]: Math.max(
                                initialFilters.min,
                                Math.min(
                                  initialFilters.max,
                                  Number(e.target.value),
                                ),
                              ),
                            })
                          }
                          className="mt-1 h-10 w-full rounded-lg border px-2 text-sm"
                        />
                      </label>
                    ))}
                  </div>
                  <input
                    className="mt-4 w-full accent-primary"
                    type="range"
                    aria-label={t('Maximum price in SEK')}
                    min={draft.min}
                    max={initialFilters.max}
                    value={draft.max}
                    onChange={(e) =>
                      setDraft({ ...draft, max: +e.target.value })
                    }
                  />
                  {draft.min > draft.max && (
                    <p role="alert">
                      {t('Minimum price must not exceed maximum.')}
                    </p>
                  )}
                </fieldset>
              )}
            </div>
          ))}
        </div>
        <SheetFooter className="flex-row border-t">
          <Button
            variant="outline"
            size="lg"
            className="max-sm:h-11"
            onClick={() => {
              setDraft(initialFilters)
              setClearQuery(true)
            }}
          >
            {t('Clear All')}
          </Button>
          <Button
            size="lg"
            className="flex-1 max-sm:h-11"
            disabled={draft.min > draft.max}
            onClick={() => {
              apply(draft, clearQuery)
              setOpen(false)
            }}
          >
            {t('Apply Filters')}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
