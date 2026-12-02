'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun, Tag } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { SwedenFlag } from '@/components/site/brand-icons'
import { cn } from '@/lib/utils'

export function AnnouncementBar() {
  const { t, locale, setLocale } = useStore()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [index, setIndex] = useState(0)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % t.promos.length), 5000)
    return () => window.clearInterval(id)
  }, [t.promos.length])

  const isDark = mounted && resolvedTheme === 'dark'
  const promo = t.promos[index]
  const nextPromo = t.promos[(index + 1) % t.promos.length]

  return (
    <div className="bg-brand-deep text-brand-deep-foreground">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-3 px-4 text-xs sm:px-6">
        <p aria-live="polite" className="flex min-w-0 items-center gap-2 truncate">
          <Tag className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span key={index} className="truncate animate-in fade-in duration-500">
            <span className="font-semibold text-gold">{promo.highlight}</span> {promo.text}
            <span className="hidden md:inline">
              <span className="mx-3 opacity-50">|</span>
              <span className="font-semibold">{nextPromo.highlight}</span> {nextPromo.text}
            </span>
          </span>
        </p>

        <div className="flex shrink-0 items-center gap-3">
          <label className="flex items-center gap-2">
            <span className="hidden sm:inline">{t.language}:</span>
            <SwedenFlag className={cn(locale !== 'sv' && 'opacity-60')} />
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as 'en' | 'sv')}
              className="cursor-pointer rounded bg-transparent py-0.5 font-semibold focus-visible:outline-2 focus-visible:outline-gold [&>option]:text-foreground"
              aria-label={t.language}
            >
              <option value="sv">SV</option>
              <option value="en">EN</option>
            </select>
          </label>

          <span className="h-4 w-px bg-brand-deep-foreground/30" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={t.toggleTheme}
            aria-pressed={isDark}
            className="flex items-center gap-0.5 rounded-full bg-black/25 p-0.5"
          >
            <span className={cn('flex size-5 items-center justify-center rounded-full transition-colors', !isDark && 'bg-brand-deep-foreground text-gold')}>
              <Sun className="size-3" aria-hidden="true" />
            </span>
            <span className={cn('flex size-5 items-center justify-center rounded-full transition-colors', isDark && 'bg-brand-deep-foreground text-brand-deep')}>
              <Moon className="size-3" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
