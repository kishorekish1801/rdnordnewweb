'use client'
import { useShopText } from './use-shop-text'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Truck, Layers3, Boxes } from 'lucide-react'
export function ShopIntro() {
  const t = useShopText()
  return (
    <>
      <nav
        aria-label={t('Breadcrumb')}
        className="flex items-center gap-2 py-4 text-xs text-muted-foreground"
      >
        <Link href="/">{t('Home')}</Link>
        <ChevronRight size={12} />
        <span className="text-foreground">{t('Shop')}</span>
      </nav>
      <section className="relative isolate overflow-hidden rounded-2xl bg-[#113f30] text-[#fffcf8]">
        <Image
          src="/images/hero.png"
          fill
          priority
          alt={t('Nordic miniatures on a sunlit oak table')}
          className="object-cover object-[70%_68%] sm:ml-[20%] sm:max-w-[80%]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#103d2e] via-[#103d2e]/85 to-transparent sm:from-20% sm:via-[#103d2e]/85 sm:via-40%" />
        <div className="relative max-w-[600px] px-6 py-8 sm:px-10 sm:py-7">
          <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[.23em] text-[#f0cd83]">
            <span className="h-px w-7 bg-current" />
            {t('RD NORDFAB COLLECTION')}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.7rem,4.6vw,4.3rem)] leading-[1.03] tracking-[-.045em]">
            {t('Discover Our')} <br />
            <i className="font-normal">{t('Collection')}</i>
          </h1>
          <p className="mt-4 max-w-96 text-[13px] leading-relaxed text-white/90 sm:text-sm">
            {t(
              'Explore thoughtfully designed 3D printed products, unique collectibles, functional designs and innovative creations.',
            )}
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-3 py-1.5 text-xs">
            <Truck size={15} className="text-[#f0cd83]" />{' '}
            {t('Free shipping above 799 SEK')}
          </p>
        </div>
      </section>
    </>
  )
}
export function Promotions() {
  const t = useShopText()
  return (
    <section className="mt-12 grid gap-4 md:grid-cols-2">
      {[
        {
          title: 'Have Your Own 3D Design?',
          text: 'Upload your design and let RD NORDFAB bring it to life.',
          note: 'STL, OBJ, STEP, 3MF, PNG, JPG, JPEG and PDF',
          image: 'printer',
          label: 'Custom printing',
          Icon: Layers3,
        },
        {
          title: 'Need Custom Parts or Bulk Production?',
          text: 'For businesses, startups, engineers and product developers.',
          note: 'Prototypes · Functional parts · Batch production',
          image: 'hero-3',
          label: 'For business',
          Icon: Boxes,
        },
      ].map(({ title, text, note, image, label, Icon }) => (
        <article
          key={title}
          className="relative isolate overflow-hidden rounded-xl bg-brand-deep p-6 text-white sm:p-8"
        >
          <Image
            src={'/images/' + image + '.png'}
            alt=""
            fill
            className="-z-10 object-cover opacity-20"
          />
          <p className="flex items-center gap-2 text-[10px] font-semibold tracking-widest text-[#f3d394] uppercase">
            <Icon size={15} />
            {t(label)}
          </p>
          <h2 className="mt-3 max-w-sm font-serif text-3xl">{t(title)}</h2>
          <p className="mt-3 text-sm">{t(text)}</p>
          <p className="mt-5 text-xs text-white/80">{t(note)}</p>
        </article>
      ))}
    </section>
  )
}
