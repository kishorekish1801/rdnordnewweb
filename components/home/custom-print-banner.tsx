'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CircleCheck, CloudUpload, Settings } from 'lucide-react'
import { Fragment } from 'react'
import { useStore } from '@/components/providers/store-provider'

const stepIcons = [CloudUpload, Settings, CircleCheck]

export function CustomPrintBanner() {
  const { t } = useStore()

  return (
    <section aria-labelledby="custom-heading" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
      <div className="relative grid overflow-hidden rounded-2xl border border-border bg-gradient-to-r from-card via-accent/60 to-accent shadow-sm lg:grid-cols-[1fr_auto_minmax(0,22rem)]">
        <div className="relative z-10 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary dark:text-gold">{t.custom.eyebrow}</p>
          <h2 id="custom-heading" className="mt-2 max-w-xs text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
            {t.custom.title}
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/80">{t.custom.description}</p>
          <Link href="/custom-print" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-brand-deep">
            {t.custom.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="relative z-10 flex items-start justify-center gap-2 px-6 pb-6 sm:gap-4 lg:items-center lg:pb-0">
          {t.custom.steps.map((step, i) => {
            const Icon = stepIcons[i]
            return (
              <Fragment key={step}>
                {i > 0 && <ArrowRight className="mt-5 size-5 shrink-0 text-primary lg:mt-0 lg:-translate-y-4 dark:text-foreground" aria-hidden="true" />}
                <li className="flex w-20 flex-col items-center gap-2 text-center sm:w-24">
                  <span className="flex size-14 items-center justify-center rounded-full border-2 border-primary/30 bg-card text-primary sm:size-16 dark:text-foreground">
                    <Icon className="size-7" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold leading-tight sm:text-sm">{step}</span>
                </li>
              </Fragment>
            )
          })}
        </ol>

        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-full">
          <Image src="/images/printer.png" alt={t.custom.alt} fill sizes="(min-width: 1024px) 22rem, 100vw" className="object-cover" />
          <div className="absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-accent to-transparent lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
