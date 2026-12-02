'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Box, Leaf, Recycle, ShieldCheck, ShoppingCart, Truck } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { cn } from '@/lib/utils'

const slideImages = ['/images/hero.png', '/images/hero-2.png', '/images/hero-3.png']

export function Hero() {
  const { t } = useStore()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = slideImages.length

  const go = useCallback((dir: 1 | -1) => setActive((i) => (i + dir + count) % count), [count])

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => go(1), 7000)
    return () => window.clearInterval(id)
  }, [paused, go])

  const slide = t.hero[active]

  const benefits = [
    { Icon: Leaf, lines: t.benefits.quality },
    { Icon: Recycle, lines: t.benefits.sustainable },
    { Icon: Truck, lines: t.benefits.delivery },
    { Icon: ShieldCheck, lines: t.benefits.secure },
  ]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="RD NORDFAB highlights"
      className="relative isolate overflow-hidden bg-background"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative aspect-[16/10] w-full sm:aspect-[16/8] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[64%]">
        {slideImages.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={t.hero[i].alt}
            fill
            priority={i === 0}
            loading={i === 0 ? undefined : 'eager'}
            sizes="(min-width: 1024px) 64vw, 100vw"
            className={cn('object-cover transition-opacity duration-700', i === active ? 'opacity-100' : 'opacity-0')}
            aria-hidden={i !== active}
          />
        ))}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-background via-background/40 to-transparent lg:block lg:w-1/3" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent lg:hidden" aria-hidden="true" />

        {active === 0 && (
          <p className="absolute right-6 top-6 hidden -rotate-6 font-serif text-3xl italic leading-tight text-white drop-shadow-md md:block xl:text-4xl" aria-hidden="true">
            Dream it.
            <br />
            <span className="ml-10">Print it!</span>
            <span className="ml-10 mt-1 block h-0.5 w-28 rounded-full bg-gold" />
          </p>
        )}

        <div className="absolute bottom-4 right-4 flex gap-2 lg:bottom-10 lg:right-8">
          <button type="button" onClick={() => go(-1)} aria-label={t.prevSlide} className="flex size-10 items-center justify-center rounded-full bg-card text-foreground shadow-md transition hover:bg-primary hover:text-primary-foreground">
            <ArrowLeft className="size-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={t.nextSlide} className="flex size-10 items-center justify-center rounded-full bg-card text-foreground shadow-md transition hover:bg-primary hover:text-primary-foreground">
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-2 sm:px-6 lg:flex lg:min-h-[34rem] lg:items-center lg:py-14">
        <div className="max-w-xl" aria-live={paused ? 'polite' : 'off'}>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            {slide.eyebrow}
            <span className="h-px w-12 bg-primary/50" aria-hidden="true" />
          </p>
          <h1 className="mt-4 text-balance font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            {slide.title}
            <br />
            {slide.titleLine2} <em className="font-bold text-primary">{slide.highlight}</em>
          </h1>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">{slide.description}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/shop" className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-brand-deep">
              <ShoppingCart className="size-4" aria-hidden="true" />
              {t.shopNow}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/custom-print" className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-primary bg-card/60 px-6 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground dark:text-foreground">
              <Box className="size-4" aria-hidden="true" />
              {t.customPrint}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-9 grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:gap-0 sm:divide-x sm:divide-border">
            {benefits.map(({ Icon, lines }) => (
              <li key={lines[0]} className="flex items-center gap-2 sm:px-4 sm:first:pl-0">
                <Icon className="size-6 shrink-0 text-primary" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-xs font-medium leading-tight">
                  {lines[0]}
                  <br />
                  {lines[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex justify-center gap-2 pb-5 lg:absolute lg:inset-x-0 lg:bottom-4 lg:pb-0">
        {slideImages.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${t.goToSlide} ${i + 1}`}
            aria-current={i === active}
            className={cn('h-2 rounded-full transition-all', i === active ? 'w-6 bg-primary' : 'w-2 bg-foreground/25 hover:bg-foreground/40')}
          />
        ))}
      </div>
    </section>
  )
}
