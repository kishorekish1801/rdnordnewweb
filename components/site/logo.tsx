import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn('group flex items-center gap-2.5', className)} aria-label="RD NORDFAB home">
      <span
        aria-hidden="true"
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-lg font-serif text-lg font-black tracking-tighter',
          inverted ? 'bg-brand-deep-foreground text-brand-deep' : 'bg-primary text-primary-foreground',
        )}
      >
        RD
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('whitespace-nowrap text-lg font-extrabold tracking-tight sm:text-xl', inverted ? 'text-brand-deep-foreground' : 'text-primary dark:text-foreground')}>
          RD NORDFAB
        </span>
        <span className={cn('mt-1 whitespace-nowrap text-[0.65rem] font-medium tracking-wide sm:text-[0.7rem]', inverted ? 'text-brand-deep-foreground/80' : 'text-muted-foreground')}>
          {'Build · Print · Innovate'}
        </span>
      </span>
    </Link>
  )
}
