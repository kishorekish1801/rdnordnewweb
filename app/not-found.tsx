import Link from 'next/link'
import { AnnouncementBar } from '@/components/site/announcement-bar'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'

export default function NotFound() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">404</p>
        <h1 className="mt-3 font-serif text-4xl font-bold">This page is being crafted</h1>
        <p className="mt-3 text-muted-foreground">
          {"We're still printing this part of the store. Head back to the homepage to keep exploring."}
        </p>
        <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-brand-deep">
          Back to home
        </Link>
      </main>
      <SiteFooter />
    </>
  )
}
