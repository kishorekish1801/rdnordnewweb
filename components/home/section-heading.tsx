import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function SectionHeading({ id, title, action }: { id: string; title: string; action?: { label: string; href: string } }) {
  return (
    <div className="relative mb-6 flex items-center justify-center gap-4">
      <span className="hidden h-px flex-1 bg-border sm:block sm:max-w-28" aria-hidden="true" />
      <h2 id={id} className="text-balance text-center text-2xl font-bold tracking-tight sm:text-[1.65rem]">
        {title}
      </h2>
      <span className="hidden h-px flex-1 bg-border sm:block sm:max-w-28" aria-hidden="true" />
      {action && (
        <Link href={action.href} className="absolute right-0 hidden items-center gap-1 text-sm font-semibold text-primary hover:underline md:flex dark:text-foreground">
          {action.label}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
