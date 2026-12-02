'use client'

import { Gem, Leaf, ShieldCheck, Zap } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { SectionHeading } from '@/components/home/section-heading'

const icons = [Gem, Leaf, Zap, ShieldCheck]

export function WhyChoose() {
  const { t } = useStore()

  return (
    <section aria-labelledby="why-heading" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
      <SectionHeading id="why-heading" title={t.why.title} />
      <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-4">
        {t.why.items.map((item, i) => {
          const Icon = icons[i]
          return (
            <li key={item.title} className="flex flex-col items-center px-4 py-6 text-center [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 [&:not(:first-child)]:border-l [&:nth-child(3)]:border-l-0 lg:[&:nth-child(3)]:border-l">
              <Icon className="size-8 text-primary dark:text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3 text-base font-bold">{item.title}</h3>
              <p className="mt-1 max-w-[14rem] text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
