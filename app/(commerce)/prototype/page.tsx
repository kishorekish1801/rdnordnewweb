import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Box,
  Layers3,
  Workflow,
  ChevronRight,
  ScanLine,
} from "lucide-react";
import {
  Guide,
  Capabilities,
  Industries,
  Questions,
} from "@/components/prototype/guide";
import { PrototypeForm } from "@/components/prototype/form";
export const metadata: Metadata = {
  title: "Prototype Parts | RD NORDFAB",
  description:
    "Explore custom 3D printed prototypes, engineering materials and small-batch parts. Prepare your prototype quotation brief.",
};
const wrap = "mx-auto w-full max-w-7xl px-5 sm:px-9 lg:px-14";
export default function PrototypePage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-neutral-900 text-white">
        <Image
          src="/images/prototype-workbench.webp"
          alt="Printed bearing housing, helical gear and caliper on the workshop bench"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[66%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/90 via-black/65 to-black/10" />
        <div className={wrap + " py-6 sm:py-8"}>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-white/80"
          >
            <Link href="/">Home</Link>
            <ChevronRight size={12} />
            Prototype parts
          </nav>
          <div className="max-w-[40rem] pt-9 pb-9 sm:pt-12 lg:pt-16">
            <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[.22em] text-gold">
              <span className="h-px w-8 bg-gold" />
              ENGINEERING &amp; PROTOTYPING
            </p>
            <h1 className="my-5 font-serif text-[clamp(2.75rem,5.4vw,5.5rem)] leading-[1.02] tracking-tight">
              From Digital Designs
              <br />
              to{" "}
              <em className="font-normal text-[#ead8b8]">
                Functional Prototypes.
              </em>
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
              Transform your engineering concepts into physical components. RD
              NORDFAB supports product developers, engineers, startups and
              businesses with custom 3D printed prototypes and functional parts.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm font-medium">
              <a
                href="#quote"
                className="inline-flex items-center gap-3 rounded-md bg-primary px-5 py-3 text-primary-foreground hover:brightness-110"
              >
                Request a Prototype Quote <ArrowRight size={16} />
              </a>
              <a
                href="#working"
                className="inline-flex items-center gap-3 rounded-md border border-white/50 bg-black/30 px-5 py-3 hover:bg-black/60"
              >
                Explore Our Capabilities <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-white/25 pt-4 font-mono text-[9px] tracking-[.15em] text-white/80">
            <span>RD NORDFAB / PROTOTYPE STUDIO</span>
            <span className="flex items-center gap-2">
              <ScanLine size={14} /> FIG. 01
            </span>
          </div>
        </div>
      </section>
      <nav aria-label="Prototype guide" className="border-b bg-card">
        <div
          className={
            wrap +
            " flex flex-wrap justify-between gap-x-3 gap-y-2 py-4 text-xs font-medium sm:text-sm"
          }
        >
          {[
            [Box, "Capabilities", "#working"],
            [Workflow, "Process", "#process"],
            [Layers3, "Materials", "#engineering"],
            [ArrowRight, "Project brief", "#quote"],
          ].map(([Icon, label, url]) => {
            const I = Icon as typeof Box;
            return (
              <a
                key={String(url)}
                href={String(url)}
                className="inline-flex items-center gap-2 hover:underline"
              >
                <I size={16} className="text-primary" />
                {String(label)}
              </a>
            );
          })}
        </div>
      </nav>
      <div className={wrap}>
        <Capabilities />
        <Guide />
        <Industries />
        <PrototypeForm />
        <aside className="my-14 rounded-xl bg-brand-deep p-8 text-brand-deep-foreground sm:p-12">
          <p className="text-xs tracking-widest text-gold">
            BUSINESS / BULK ORDERS
          </p>
          <h2 className="mt-3 font-serif text-4xl">
            Need Prototypes for Your Business?
          </h2>
          <p className="my-4 max-w-xl">
            Work with RD NORDFAB on custom engineering components, product
            development and small-batch manufacturing.
          </p>
          <Link
            className="inline-flex items-center gap-3 underline underline-offset-4"
            href="/business"
          >
            Discuss Your Project <ArrowRight size={16} />
          </Link>
        </aside>
        <Questions />
        <section className="border-t py-16 text-center">
          <p className="text-xs tracking-widest text-primary">
            BUILD · PRINT · INNOVATE
          </p>
          <h2 className="my-4 font-serif text-4xl sm:text-5xl">
            Let&apos;s Build Your Next Prototype.
          </h2>
          <p>
            Have an engineering challenge or product idea? Share your
            requirements with RD NORDFAB.
          </p>
          <a
            href="#quote"
            className="mt-6 inline-flex items-center gap-3 rounded-md bg-primary px-5 py-3 text-primary-foreground"
          >
            Start Your Prototype Request <ArrowRight size={16} />
          </a>
        </section>
      </div>
    </main>
  );
}
