'use client'
import Image from 'next/image'
import { useRef, useState, type TouchEvent } from 'react'
import { ArrowLeft, ArrowRight, Expand, X, ZoomIn, ZoomOut } from 'lucide-react'
import { cn } from '@/lib/utils'
const crops = ['50% 50%', '32% 43%', '75% 32%', '55% 78%']
export function Gallery({
  src,
  name,
  sv,
}: {
  src: string
  name: string
  sv: boolean
}) {
  const [view, setView] = useState(0),
    [zoom, setZoom] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null),
    start = useRef<[number, number] | null>(null)
  const labels = sv
    ? ['Helbild', 'Närbild', 'Ytdetalj', 'Basdetalj']
    : ['Full view', 'Close-up', 'Surface detail', 'Base detail']
  function select(i: number) {
    setView((i + 4) % 4)
    setZoom(false)
  }
  function swipe(e: TouchEvent) {
    if (!start.current) return
    const dx = e.changedTouches[0].clientX - start.current[0],
      dy = e.changedTouches[0].clientY - start.current[1]
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
      select(view + (dx < 0 ? 1 : -1))
    start.current = null
  }
  const touch = {
    onTouchStart: (e: TouchEvent) => {
      start.current = [e.touches[0].clientX, e.touches[0].clientY]
    },
    onTouchEnd: swipe,
  }
  const circle =
    'grid size-10 place-items-center rounded-full bg-card/95 text-foreground shadow-sm hover:bg-card focus-visible:ring-2'
  function photo(full = false) {
    return (
      <Image
        src={src}
        alt={`${name} — ${labels[view]}`}
        fill
        priority={!full}
        sizes={full ? '100vw' : '(min-width:768px) 52vw,100vw'}
        className={cn(
          full ? 'object-contain' : 'object-cover',
          'transition-transform duration-500 motion-reduce:transition-none',
        )}
        style={{
          transform: `scale(${(view ? 2 : 1) * (zoom ? 1.55 : 1)})`,
          transformOrigin: crops[view],
        }}
      />
    )
  }
  const zoomButton = (
    <button
      type="button"
      className={circle}
      aria-label={sv ? 'Zooma' : 'Zoom image'}
      aria-pressed={zoom}
      onClick={() => setZoom(!zoom)}
    >
      {zoom ? <ZoomOut size={17} /> : <ZoomIn size={17} />}
    </button>
  )
  return (
    <section
      aria-label={sv ? 'Produktgalleri' : 'Product gallery'}
      className="min-w-0"
    >
      <div
        {...touch}
        className="relative isolate aspect-square touch-pan-y overflow-hidden rounded-2xl bg-secondary"
      >
        {photo()}
        <span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-brand-deep dark:text-foreground">
          0{view + 1} / 04
        </span>
        <div className="absolute bottom-4 right-4 flex gap-2">
          {zoomButton}
          <button
            className={circle}
            aria-label={sv ? 'Visa helskärm' : 'View fullscreen'}
            onClick={() => {
              setZoom(false)
              dialog.current?.showModal()
            }}
          >
            <Expand size={16} />
          </button>
        </div>
      </div>
      <div className="mt-3 flex gap-2.5">
        {labels.map((label, i) => (
          <button
            key={i}
            aria-label={label}
            aria-pressed={view === i}
            onClick={() => select(i)}
            className={cn(
              'relative aspect-square w-[19%] max-w-20 overflow-hidden rounded-lg border-2',
              i === view
                ? 'border-primary ring-2 ring-primary/20'
                : 'border-transparent',
            )}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
              style={{
                transform: `scale(${i ? 2 : 1})`,
                transformOrigin: crops[i],
              }}
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={name}
        onClose={() => setZoom(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') select(view + 1)
          if (e.key === 'ArrowLeft') select(view - 1)
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-background p-4 text-foreground backdrop:bg-black/80"
      >
        <div className="mx-auto flex h-full max-w-6xl flex-col gap-4">
          <header className="flex items-center justify-between">
            <h2 className="font-serif text-2xl">{name}</h2>
            <button
              autoFocus
              className={circle}
              onClick={() => dialog.current?.close()}
              aria-label={sv ? 'Stäng' : 'Close viewer'}
            >
              <X />
            </button>
          </header>
          <div
            {...touch}
            className="relative min-h-0 flex-1 touch-pan-y overflow-hidden rounded-xl"
          >
            {photo(true)}
          </div>
          <div className="flex items-center justify-center gap-5">
            <button
              className={circle}
              aria-label={sv ? 'Föregående' : 'Previous view'}
              onClick={() => select(view - 1)}
            >
              <ArrowLeft size={18} />
            </button>
            <p aria-live="polite" className="text-sm">
              {view + 1} / 4 · {labels[view]}
            </p>
            <button
              className={circle}
              aria-label={sv ? 'Nästa' : 'Next view'}
              onClick={() => select(view + 1)}
            >
              <ArrowRight size={18} />
            </button>
            {zoomButton}
          </div>
        </div>
      </dialog>
    </section>
  )
}
