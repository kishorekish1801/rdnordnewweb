import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowDownRight,
  ArrowRight,
  Box,
  ChevronRight,
  FileUp,
  Layers3,
  SlidersHorizontal,
  FileCheck2,
  PackageCheck,
} from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[.2em]">
      <span aria-hidden className="h-px w-6 bg-gold" />
      {children}
    </p>
  )
}
export function QuoteLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#quote"
      className={cn(buttonVariants({ size: 'lg' }), 'min-h-11 px-5')}
    >
      {children}
      <ArrowRight />
    </a>
  )
}
export function WorkshopIntro() {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 py-4 text-xs text-muted-foreground"
      >
        <Link href="/">Home</Link>
        <ChevronRight size={12} />
        <span>Custom 3D Printing</span>
      </nav>
      <section className="grid overflow-hidden rounded-2xl border bg-card md:grid-cols-[1fr_1fr]">
        <div className="flex flex-col items-start justify-center px-6 py-9 sm:px-9 lg:px-12 lg:py-14">
          <div className="text-primary">
            <Eyebrow>Custom 3D Printing</Eyebrow>
          </div>
          <h1 className="mt-5 font-serif text-[clamp(2.75rem,4.7vw,4.65rem)] leading-[1.01] tracking-[-.048em]">
            Your Ideas.
            <br />
            Our Technology.
            <br />
            <i className="font-normal text-primary">Real Products.</i>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground lg:text-base">
            From simple creative designs to complex engineering components, RD
            NORDFAB transforms your digital ideas into high-quality physical
            products using advanced 3D printing technology.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
            <QuoteLink>Request a Quote</QuoteLink>
            <a
              href="#materials"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"
            >
              Explore Materials <ArrowDownRight size={16} />
            </a>
          </div>
        </div>
        <figure className="relative isolate min-h-64 overflow-hidden bg-brand-deep md:min-h-full">
          <Image
            src="/images/custom-print-workshop.png"
            fill
            priority
            sizes="(min-width:768px) 50vw,100vw"
            className="object-cover"
            alt="Printer nozzle building a sage-green mechanical gear on a textured print bed"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-black/75 to-transparent p-5 pt-14 text-white sm:p-7 sm:pt-14">
            <span className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg border border-white/40">
                <Box size={19} />
              </span>
              <span>
                <span className="block text-[9px] tracking-[.18em] uppercase text-white/80">
                  Workshop study / 01
                </span>
                <span className="text-sm">Precision gear prototype</span>
              </span>
            </span>
            <Layers3 size={19} />
          </figcaption>
        </figure>
      </section>
    </>
  )
}
const steps = [
  [
    FileUp,
    'Upload Your Design',
    'Upload your 3D model, CAD file, technical drawing or reference image.',
  ],
  [
    SlidersHorizontal,
    'Select Your Requirements',
    'Choose material, colour, quantity and dimensions.',
  ],
  [
    FileCheck2,
    'Receive Your Quote',
    'Our team reviews your files and sends a quotation.',
  ],
  [
    PackageCheck,
    'Production & Delivery',
    'After approval, we manufacture your product and arrange delivery.',
  ],
] as const
export function Process() {
  return (
    <section className="py-12 sm:py-16">
      <Eyebrow>The process</Eyebrow>
      <h2 className="mt-2 font-serif text-4xl tracking-tight">How it works</h2>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([Icon, title, text], i) => (
          <li key={title} className="rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground">
                <Icon size={20} />
              </span>
              <span className="font-serif text-xl italic text-muted-foreground">
                0{i + 1}
              </span>
            </div>
            <h3 className="mt-5 font-serif text-xl">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
