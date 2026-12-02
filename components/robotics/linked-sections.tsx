"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { groupOrder, roboticsBySlug, type GroupKey } from "@/lib/robotics";
import { Market } from "./market";
import { Enquiry } from "./enquiry";

function MarketFromUrl() {
  const category = useSearchParams().get("category");
  const group = groupOrder.includes(category as GroupKey)
    ? (category as GroupKey)
    : "all";
  return <Market key={group} initialGroup={group} />;
}

function EnquiryFromUrl() {
  const params = useSearchParams();
  const product = roboticsBySlug(params.get("product") ?? "");
  const intent = params.get("intent") === "quote" ? "quote" : "enquiry";
  return (
    <Enquiry
      key={product?.slug ?? "none"}
      product={product}
      intent={product ? intent : undefined}
    />
  );
}

export function LinkedMarket() {
  return (
    <Suspense fallback={<Market />}>
      <MarketFromUrl />
    </Suspense>
  );
}

export function LinkedEnquiry() {
  return (
    <Suspense fallback={<Enquiry />}>
      <EnquiryFromUrl />
    </Suspense>
  );
}
