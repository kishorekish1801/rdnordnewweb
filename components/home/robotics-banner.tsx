'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'

export function RoboticsBanner() {
  const { t } = useStore()

  return (
    <section aria-labelledby="robotics-heading" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
      <div className="relative isolate flex min-h-64 items-end overflow-hidden rounded-2xl bg-[#0b1424] sm:min-h-72 sm:items-center">
        <Image src="/images/robotics.png" alt={t.robotics.alt} fill sizes="(min-width: 1280px) 80rem, 100vw" className="-z-10 object-cover object-[70%_center]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1424] via-[#0b1424]/70 to-transparent sm:bg-gradient-to-r sm:via-[#0b1424]/60" aria-hidden="true" />
        <div className="max-w-md p-6 text-white sm:p-10">
          <h2 id="robotics-heading" className="font-serif text-3xl font-bold sm:text-4xl">
            {t.robotics.title}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-white/85 sm:text-base">{t.robotics.description}</p>
          <Link href="/robotics" className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-gold px-5 text-sm font-bold text-gold-foreground transition hover:brightness-110">
            {t.robotics.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
