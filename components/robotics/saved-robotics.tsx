"use client";
import { useStore } from "@/components/providers/store-provider";
import { robotics } from "@/lib/robotics";
import { ConceptCard } from "./market";
import { useRoboticsCopy } from "./use-robotics-copy";

export function SavedRobotics({ cartView }: { cartView: boolean }) {
  const { cart, wishlist } = useStore();
  const { c } = useRoboticsCopy();
  const saved = robotics.filter((p) =>
    cartView ? cart.some((l) => l.productId === p.id) : wishlist.includes(p.id),
  );
  if (!saved.length) return null;
  return (
    <section className="my-6">
      <h2 className="font-serif text-2xl">{c.saved.title}</h2>
      {saved.some((p) => p.status !== "available") && (
        <p className="my-3 text-sm">{c.saved.note}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {saved.map((p) => (
          <ConceptCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
