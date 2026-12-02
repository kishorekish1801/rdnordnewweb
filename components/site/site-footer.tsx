'use client'

import Link from 'next/link'
import { useStore } from '@/components/providers/store-provider'
import { EuFlag, SocialLinks, SwedenFlag } from '@/components/site/brand-icons'
import { Logo } from '@/components/site/logo'
import type { Currency } from '@/lib/catalog'

export function SiteFooter() {
  const { t, currency, setCurrency } = useStore()
  const l = t.footer.links

  const columns = [
    { title: t.footer.quickLinks, links: [[l.home, '/'], [l.shop, '/shop'], [l.customPrint, '/custom-print'], [l.prototype, '/prototype']] },
    { title: t.footer.company, links: [[l.about, '/about'], [l.contact, '/contact'], [l.faq, '/faq'], [l.privacy, '/privacy']] },
    { title: t.footer.business, links: [[l.bulk, '/business'], [l.b2b, '/business#b2b'], [l.partnerships, '/business#partnerships']] },
    { title: t.footer.support, links: [[l.shipping, '/shipping'], [l.returns, '/returns'], [l.terms, '/terms']] },
  ]

  return (
    <footer className="bg-brand-deep text-brand-deep-foreground">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(4,1fr)_1.2fr] lg:gap-0 lg:divide-x lg:divide-brand-deep-foreground/20">
          <div className="lg:pr-8">
            <Logo inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-deep-foreground/80">{t.footer.about}</p>
            <SocialLinks className="-ml-2 mt-4 gap-2" />
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:px-6">
              <h2 className="text-sm font-bold">{col.title}</h2>
              <ul className="mt-3 space-y-2">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-brand-deep-foreground/80 transition-colors hover:text-gold">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:pl-6">
            <label htmlFor="footer-currency" className="text-sm font-bold">
              {t.footer.currency}
            </label>
            <select
              id="footer-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="mt-3 block h-10 w-full max-w-40 cursor-pointer rounded-full border border-brand-deep-foreground/30 bg-transparent px-4 text-sm focus-visible:outline-2 focus-visible:outline-gold [&>option]:text-[#151515]"
            >
              <option value="SEK">SEK</option>
              <option value="EUR">EUR</option>
            </select>
            <p className="mt-4 flex items-center gap-3 text-sm">
              <EuFlag className="shrink-0" />
              {t.footer.shippingAcross}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-brand-deep-foreground/20 pt-5 text-xs text-brand-deep-foreground/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {'© 2026 RD NORDFAB.'} {t.footer.rights}
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <SwedenFlag />
            {t.footer.madeIn}
            <span aria-hidden="true">|</span>
            {t.footer.shippingEurope}
          </p>
        </div>
      </div>
    </footer>
  )
}
