"use client";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Boxes,
  ChevronRight,
  Component,
  DraftingCompass,
  Layers,
  Plus,
  ScanLine,
  Wrench,
} from "lucide-react";
import { groupOrder } from "@/lib/robotics";
import { useRoboticsCopy } from "./use-robotics-copy";

export const wrap = "mx-auto w-full max-w-7xl px-5 sm:px-9 lg:px-14";
const link =
  "inline-flex items-center gap-2 font-medium text-primary underline underline-offset-4";

function Heading({ n, title }: { n: string; title: string }) {
  return (
    <>
      <p className="text-xs font-medium tracking-[.2em] text-primary">{n}</p>
      <h2 className="mt-3 mb-6 font-serif text-4xl sm:text-5xl">{title}</h2>
    </>
  );
}

export function Hero() {
  const { c } = useRoboticsCopy();
  return (
    <section className="relative isolate overflow-hidden bg-brand-deep text-white">
      <Image
        src="/images/robotics-studio.webp"
        alt={c.hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[68%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#031c16]/95 via-[#071c16]/70 to-black/10" />
      <div className={wrap + " py-5 sm:py-7"}>
        <nav
          aria-label={c.meta.breadcrumbLabel}
          className="flex items-center gap-2 text-xs text-white/80"
        >
          <Link href="/">{c.meta.breadcrumbHome}</Link>
          <ChevronRight size={12} aria-hidden="true" />
          <span aria-current="page">{c.meta.breadcrumbPage}</span>
        </nav>
        <div className="py-10 sm:py-12 lg:py-16">
          <p className="flex items-center gap-3 text-[10px] font-bold tracking-[.25em] text-gold">
            <span className="h-px w-8 bg-gold" />
            {c.hero.label}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.65rem,5.6vw,5.4rem)] leading-[1.02] tracking-tight">
            {c.hero.titleLead}
            <br />
            <em className="font-normal text-[#efe1c6]">{c.hero.titleAccent}</em>
          </h1>
          <p className="my-5 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
            {c.hero.body}
          </p>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <a
              className="inline-flex items-center gap-3 rounded-md bg-gold px-5 py-3 text-gold-foreground hover:brightness-110"
              href="#innovations"
            >
              {c.hero.primary} <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              className="inline-flex items-center gap-3 rounded-md border border-white/50 bg-black/30 px-5 py-3 hover:bg-black/60"
              href="#enquiry"
            >
              {c.hero.secondary} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="flex justify-between gap-3 border-t border-white/30 pt-3 font-mono text-[9px] tracking-[.15em] text-white/85">
          <span>{c.hero.footerLeft}</span>
          <span className="flex items-center gap-2">
            <ScanLine size={13} aria-hidden="true" /> {c.hero.footerRight}
          </span>
        </div>
      </div>
    </section>
  );
}

export function StudioIndex() {
  const { c } = useRoboticsCopy();
  const ids = ["market", "collections", "innovations", "enquiry"];
  return (
    <nav aria-label={c.index.label} className="border-b bg-card">
      <div
        className={
          wrap +
          " flex flex-wrap justify-between gap-3 py-4 text-xs font-medium sm:text-sm"
        }
      >
        {ids.map((id, i) => (
          <a
            className="inline-flex items-center gap-2 hover:underline"
            key={id}
            href={"#" + id}
          >
            <span className="font-mono text-xs text-muted-foreground">
              {String(i + 1).padStart(2, "0")}
            </span>
            {c.index.items[i]}
          </a>
        ))}
      </div>
    </nav>
  );
}

const projectImages = ["arms1", "platforms1", "drones1"];
const capabilityIcons = [
  Box,
  DraftingCompass,
  Boxes,
  Wrench,
  Component,
  Layers,
];

export function StudioGuide() {
  const { c } = useRoboticsCopy();
  const extras = [
    { href: "/robotics?category=platforms#market", img: "platforms0" },
    { href: "#enquiry", img: "components4" },
  ];
  return (
    <>
      <section id="collections" className="scroll-mt-24 border-t py-14">
        <Heading n={c.collections.eyebrow} title={c.collections.title} />
        <div className="grid gap-5 sm:grid-cols-2">
          {groupOrder.map((g) => (
            <article
              key={g}
              className="overflow-hidden rounded-lg border bg-card"
            >
              <div className="relative aspect-[2.4]">
                <Image
                  src={`/images/robot-${g}0.webp`}
                  fill
                  alt={c.collections.imageAlt(c.groups[g].title)}
                  sizes="(min-width:640px) 50vw,100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-3xl">{c.groups[g].title}</h3>
                <p className="my-2 text-sm text-muted-foreground">
                  {c.groups[g].note}
                </p>
                {g === "drones" && (
                  <p className="mb-2 text-sm">{c.collections.droneNote}</p>
                )}
                <Link className={link} href={`/robotics?category=${g}#market`}>
                  {c.collections.browse}{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {c.collections.extra.map((item, i) => (
            <article
              key={item.title}
              className="flex items-center gap-4 rounded-lg border bg-card p-4"
            >
              <Image
                src={`/images/robot-${extras[i].img}.webp`}
                width={90}
                height={90}
                alt=""
                className="size-20 rounded-md object-cover"
              />
              <div>
                <h3 className="font-serif text-xl">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.body}</p>
                <Link href={extras[i].href} className={link}>
                  {item.cta} <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="innovations" className="scroll-mt-24 border-t py-14">
        <Heading n={c.innovations.eyebrow} title={c.innovations.title} />
        <p className="mb-6 text-sm text-muted-foreground">
          {c.innovations.note}
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {c.innovations.items.map((item, i) => (
            <article key={item.title}>
              <Image
                src={`/images/robot-${projectImages[i]}.webp`}
                width={550}
                height={450}
                className="aspect-[1.35] w-full rounded-lg object-cover"
                alt={c.innovations.imageAlt(item.title)}
              />
              <p className="mt-4 text-xs text-primary">{item.tags}</p>
              <h3 className="my-2 font-serif text-2xl">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.body}</p>
              <details>
                <summary className="mt-3 cursor-pointer text-sm font-semibold text-primary">
                  {c.innovations.learnMore}
                </summary>
                <p className="mt-2 text-sm">{item.more}</p>
              </details>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t py-12">
        <Heading n={c.capabilities.eyebrow} title={c.capabilities.title} />
        <p className="mb-5 max-w-2xl">{c.capabilities.body}</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.capabilities.items.map((s, i) => {
            const Icon = capabilityIcons[i];
            return (
              <div
                key={s}
                className="flex items-center gap-3 rounded-lg border bg-card p-4"
              >
                <Icon
                  size={21}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />
                {s}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-8 rounded-xl bg-brand-deep p-8 text-brand-deep-foreground sm:p-12">
        <p className="text-xs tracking-widest text-gold">{c.custom.eyebrow}</p>
        <h2 className="mt-3 font-serif text-4xl">{c.custom.title}</h2>
        <p className="my-4">{c.custom.body}</p>
        <Link
          className="inline-flex items-center gap-2 underline"
          href="/prototype#quote"
        >
          {c.custom.cta} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}

export function Support() {
  const { c } = useRoboticsCopy();
  return (
    <>
      <aside className="my-12 border-y py-9">
        <Heading n={c.business.eyebrow} title={c.business.title} />
        <p className="mb-4 max-w-2xl">{c.business.body}</p>
        <Link className={link} href="/business">
          {c.business.cta} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </aside>
      <section className="mx-auto max-w-3xl py-8">
        <Heading n={c.faq.eyebrow} title={c.faq.title} />
        {c.faq.items.map(([q, a]) => (
          <details key={q} className="group border-t">
            <summary className="flex cursor-pointer items-center justify-between gap-3 py-4 font-medium">
              {q}
              <Plus
                size={16}
                className="shrink-0 group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <p className="pb-4 text-sm">{a}</p>
          </details>
        ))}
      </section>
      <section className="border-t py-14 text-center">
        <p className="text-xs tracking-[.2em] text-primary">
          {c.final.eyebrow}
        </p>
        <h2 className="my-4 font-serif text-4xl">{c.final.title}</h2>
        <p>{c.final.body}</p>
        <a
          href="#enquiry"
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-primary-foreground"
        >
          {c.final.cta} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>
    </>
  );
}
