'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { ArrowLeft, ArrowRight, Star, StarHalf } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { SectionHeading } from '@/components/home/section-heading'
import { testimonials } from '@/lib/catalog'

export function Testimonials() {
  const { t, locale } = useStore()
  const trackRef = useRef<HTMLUListElement>(null)

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
    if (dir === 1 && atEnd) track.scrollTo({ left: 0, behavior: 'smooth' })
    else track.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="reviews-heading" className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6">
      <SectionHeading id="reviews-heading" title={t.reviews.title} />
      <div className="relative sm:px-12">
        <button type="button" onClick={() => scroll(-1)} aria-label={t.reviews.prev} className="absolute left-0 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card shadow-sm transition hover:bg-primary hover:text-primary-foreground sm:flex">
          <ArrowLeft className="size-5" />
        </button>
        <ul ref={trackRef} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth">
          {testimonials.map((r) => (
            <li key={r.id} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]">
              <figure className="flex h-full items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
                <Image src={r.avatar} alt="" width={64} height={64} className="size-16 shrink-0 rounded-full object-cover" />
                <div className="min-w-0">
                  <blockquote className="text-sm leading-relaxed">{`"${r.quote[locale]}"`}</blockquote>
                  <figcaption className="mt-2 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">{r.name}</span>, {r.location}
                  </figcaption>
                  <Stars rating={r.rating} label={`${r.rating} ${t.reviews.rating}`} />
                </div>
              </figure>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => scroll(1)} aria-label={t.reviews.next} className="absolute right-0 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card shadow-sm transition hover:bg-primary hover:text-primary-foreground sm:flex">
          <ArrowRight className="size-5" />
        </button>
      </div>
    </section>
  )
}

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="mt-1.5 flex gap-0.5 text-gold" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => {
        if (rating >= i + 1) return <Star key={i} className="size-4 fill-current" aria-hidden="true" />
        if (rating > i) return <StarHalf key={i} className="size-4 fill-current" aria-hidden="true" />
        return <Star key={i} className="size-4 opacity-30" aria-hidden="true" />
      })}
    </div>
  )
}
