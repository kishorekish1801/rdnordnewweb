"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  MessageSquareText,
  Search,
  ShoppingBag,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useStore } from "@/components/providers/store-provider";
import { cn } from "@/lib/utils";
import {
  enquiryHref,
  groupOrder,
  robotics,
  type GroupKey,
  type ProductStatus,
  type RoboticsProduct,
} from "@/lib/robotics";
import { useRoboticsCopy } from "./use-robotics-copy";

const PAGE_SIZE = 8;
type SortKey = "featured" | "new" | "low" | "high";

const statusTone: Record<ProductStatus, string> = {
  available: "bg-primary text-primary-foreground",
  "made-to-order": "border border-gold bg-gold/15 text-foreground",
  concept: "border bg-muted text-muted-foreground",
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  const { c } = useRoboticsCopy();
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
        statusTone[status],
      )}
    >
      {c.status[status]}
    </span>
  );
}

export function ProductActions({ p }: { p: RoboticsProduct }) {
  const store = useStore();
  const { c, locale } = useRoboticsCopy();
  const name = p.name[locale];
  const liked = store.isWishlisted(p.id);
  const inCart = store.cart.find((l) => l.productId === p.id)?.quantity ?? 0;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.status === "available" ? (
        <Button
          size="sm"
          onClick={() => store.addToCart(p.id)}
          aria-label={c.card.addLabel(name)}
        >
          <ShoppingBag data-icon="inline-start" />
          {inCart > 0 ? c.card.inCart(inCart) : c.card.addToCart}
        </Button>
      ) : (
        <Link href={enquiryHref(p)} className={buttonVariants({ size: "sm" })}>
          <MessageSquareText data-icon="inline-start" />
          {p.status === "made-to-order" ? c.card.requestQuote : c.card.enquire}
        </Link>
      )}
      <Button
        size="sm"
        variant="outline"
        aria-pressed={liked}
        aria-label={
          liked ? c.card.wishlistRemove(name) : c.card.wishlistAdd(name)
        }
        onClick={() => store.toggleWishlist(p.id)}
      >
        <Heart fill={liked ? "currentColor" : "none"} />
      </Button>
    </div>
  );
}

export function ConceptCard({
  p,
  index,
}: {
  p: RoboticsProduct;
  index?: number;
}) {
  const { price } = useStore();
  const { c, locale } = useRoboticsCopy();
  const href = "/shop/product/" + p.slug;
  return (
    <article
      data-index={index}
      className="flex flex-col overflow-hidden rounded-lg border bg-card"
    >
      <Link
        href={href}
        className="relative block aspect-[1.45] overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={p.images[0]}
          fill
          sizes="(min-width:1024px) 25vw,(min-width:640px) 50vw,100vw"
          alt=""
          className="object-cover motion-safe:transition-transform hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col items-start gap-2 p-4">
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
            {c.groups[p.group].title}
          </span>
          <StatusBadge status={p.status} />
        </div>
        <h3 className="font-serif text-xl">
          <Link href={href} className="hover:underline">
            {p.name[locale]}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">{p.description[locale]}</p>
        <p className="mt-auto pt-2 text-sm">
          <b>{price(p.priceSek)}</b>
          {!p.priceVerified && (
            <span className="text-muted-foreground">
              {" "}
              · {c.card.samplePrice}
            </span>
          )}
        </p>
        {p.isSample && (
          <p className="text-xs text-muted-foreground">
            {c.card.sampleListing} · {c.types[p.productType]}
          </p>
        )}
        <ProductActions p={p} />
        <Link
          className="mt-1 inline-flex items-center gap-2 text-sm text-primary underline"
          href={href}
        >
          {c.card.viewDetails} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function Market({
  initialGroup = "all",
}: {
  initialGroup?: GroupKey | "all";
}) {
  const { c, locale } = useRoboticsCopy();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<GroupKey | "all">(initialGroup);
  const [sort, setSort] = useState<SortKey>("featured");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const focusFrom = useRef<number | null>(null);

  const term = query.trim().toLowerCase();
  const rows = robotics
    .filter(
      (p) =>
        (group === "all" || p.group === group) &&
        [
          p.name.en,
          p.name.sv,
          p.description[locale],
          c.groups[p.group].title,
          c.status[p.status],
          c.types[p.productType],
        ]
          .join(" ")
          .toLowerCase()
          .includes(term),
    )
    .sort((a, b) =>
      sort === "low"
        ? a.priceSek - b.priceSek
        : sort === "high"
          ? b.priceSek - a.priceSek
          : sort === "new"
            ? b.introduced - a.introduced
            : (a.introduced % 6) - (b.introduced % 6) ||
              a.introduced - b.introduced,
    );
  const shown = rows.slice(0, limit);

  useEffect(() => {
    if (focusFrom.current === null) return;
    document
      .querySelector<HTMLElement>(
        `#market [data-index="${focusFrom.current}"] h3 a`,
      )
      ?.focus();
    focusFrom.current = null;
  }, [limit]);

  const reset = () => setLimit(PAGE_SIZE);
  const chips: (GroupKey | "all")[] = ["all", ...groupOrder];

  return (
    <section id="market" className="scroll-mt-24 py-14">
      <p className="text-xs tracking-[.2em] text-primary">{c.market.eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl sm:text-5xl">{c.market.title}</h2>
      <p className="my-4 max-w-3xl text-muted-foreground">{c.market.body}</p>
      <p className="border-l-2 border-gold pl-3 text-sm">
        {c.market.disclosure}
      </p>

      <div
        role="group"
        aria-label={c.market.categoryLabel}
        className="mt-6 flex flex-wrap gap-2"
      >
        {chips.map((key) => {
          const count =
            key === "all"
              ? robotics.length
              : robotics.filter((p) => p.group === key).length;
          const active = group === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setGroup(key);
                reset();
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card hover:border-primary",
              )}
            >
              {key === "all" ? c.market.all : c.groups[key].title}
              <span
                className={cn(
                  "ml-2 text-xs",
                  active ? "opacity-80" : "text-muted-foreground",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="my-5 flex flex-wrap gap-3">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-md border bg-card px-3">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            aria-label={c.market.searchLabel}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              reset();
            }}
            placeholder={c.market.searchPlaceholder}
            className="min-w-32 flex-1 bg-transparent py-2.5"
          />
        </label>
        <select
          aria-label={c.market.sortLabel}
          value={sort}
          onChange={(e) => {
            setSort(e.target.value as SortKey);
            reset();
          }}
          className="rounded-md border bg-card px-3 py-2"
        >
          {(Object.keys(c.market.sorts) as SortKey[]).map((key) => (
            <option key={key} value={key}>
              {c.market.sorts[key]}
            </option>
          ))}
        </select>
      </div>

      <p role="status" className="mb-3 text-xs text-muted-foreground">
        {c.market.showing(shown.length, rows.length)}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p, i) => (
          <ConceptCard key={p.id} p={p} index={i} />
        ))}
      </div>
      {rows.length > limit && (
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            focusFrom.current = limit;
            setLimit(limit + PAGE_SIZE);
          }}
        >
          {c.market.showMore}
        </Button>
      )}
      {rows.length === 0 && (
        <div className="flex flex-col items-start gap-3 rounded-lg border bg-card p-6">
          <p>{c.market.empty}</p>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setGroup("all");
              setSort("featured");
              reset();
            }}
          >
            {c.market.clear}
          </Button>
        </div>
      )}
    </section>
  );
}

export function ConceptDetails({ p }: { p: RoboticsProduct }) {
  const { price } = useStore();
  const { c, locale } = useRoboticsCopy();
  const facts: [string, string][] = [
    [c.details.status, c.status[p.status]],
    [c.details.category, c.groups[p.group].title],
    [c.details.type, c.types[p.productType]],
    [c.details.material, p.material?.[locale] ?? c.details.notConfirmed],
    [c.details.dimensions, p.dimensions ?? c.details.notConfirmed],
  ];
  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <Link className="text-sm text-primary underline" href="/robotics#market">
        {c.details.back}
      </Link>
      <div className="my-8 grid items-start gap-8 md:grid-cols-2">
        <Image
          src={p.images[0]}
          width={650}
          height={580}
          priority
          alt={c.card.imageAlt(p.name[locale])}
          className="w-full rounded-xl"
        />
        <div className="flex flex-col items-start gap-4">
          <p className="text-xs tracking-widest text-primary">
            {p.isSample ? c.details.eyebrow + " / " : ""}
            {c.groups[p.group].title.toUpperCase()}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl">{p.name[locale]}</h1>
          <StatusBadge status={p.status} />
          <p>{p.description[locale]}</p>
          <p className="font-semibold">
            {price(p.priceSek)}
            {!p.priceVerified && (
              <span className="font-normal text-muted-foreground">
                {" "}
                · {c.card.samplePrice}
              </span>
            )}
          </p>
          <ProductActions p={p} />
          {p.isSample && (
            <p className="border-l-2 border-gold pl-3 text-sm">
              {c.details.conceptNote}
              {p.group === "drones" && " " + c.details.droneNote}
            </p>
          )}
          <dl className="grid w-full grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t pt-4 text-sm">
            {facts.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <section className="w-full border-t pt-4">
            <h2 className="font-serif text-2xl">{c.details.specsTitle}</h2>
            {p.specs.length ? (
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                {p.specs.map((s) => (
                  <div key={s.label.en} className="contents">
                    <dt className="text-muted-foreground">{s.label[locale]}</dt>
                    <dd>{s.value[locale]}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                {c.details.specsPending}
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
