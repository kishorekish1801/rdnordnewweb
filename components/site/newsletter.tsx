'use client'

import { useState } from 'react'
import { Mail } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { SocialLinks } from '@/components/site/brand-icons'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Newsletter() {
  const { t } = useStore()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'invalid' | 'success'>('idle')

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus('invalid')
      return
    }
    setStatus('success')
    setEmail('')
  }

  return (
    <section aria-labelledby="newsletter-heading" className="bg-primary text-primary-foreground dark:bg-brand-deep">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-7 sm:px-6 lg:grid-cols-[1fr_1.2fr_auto] lg:gap-10">
        <div className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold text-gold-foreground">
            <Mail className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h2 id="newsletter-heading" className="text-lg font-bold">
              {t.newsletter.title}
            </h2>
            <p className="text-sm text-primary-foreground/80">{t.newsletter.description}</p>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="w-full">
          <label htmlFor="newsletter-email" className="sr-only">
            {t.newsletter.label}
          </label>
          <div className="flex h-12 overflow-hidden rounded-full bg-white p-1">
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (status !== 'idle') setStatus('idle')
              }}
              placeholder={t.newsletter.placeholder}
              aria-invalid={status === 'invalid'}
              aria-describedby="newsletter-status"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm text-[#151515] outline-none placeholder:text-[#6b665e]"
            />
            <button type="submit" className="shrink-0 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-brand-deep">
              {t.newsletter.subscribe}
            </button>
          </div>
          <p id="newsletter-status" aria-live="polite" className="mt-2 min-h-5 px-4 text-sm">
            {status === 'invalid' && <span className="text-gold">{t.newsletter.invalid}</span>}
            {status === 'success' && t.newsletter.success}
          </p>
        </form>

        <div className="lg:border-l lg:border-primary-foreground/25 lg:pl-10">
          <p className="mb-1 text-sm font-semibold">{t.newsletter.follow}</p>
          <SocialLinks className="-ml-2 gap-2" />
        </div>
      </div>
    </section>
  )
}
