"use client";
import { useStore } from "@/components/providers/store-provider";
import { catalog } from "@/lib/shop";
import { ItemCard } from "./item-card";
import Link from "next/link";
import { robotics } from "@/lib/robotics";
import { SavedRobotics } from "@/components/robotics/saved-robotics";
const unitPrice = (id: string) =>
  catalog.find((p) => p.id === id)?.priceSek ??
  robotics.find((p) => p.id === id && p.status === "available")?.priceSek ??
  null;
export function SavedItems({ cartView = false }: { cartView?: boolean }) {
  const { cart, wishlist, price } = useStore();
  const rows = catalog.filter((p) =>
    cartView ? cart.some((l) => l.productId === p.id) : wishlist.includes(p.id),
  );
  return (
    <main className="mx-auto min-h-[45vh] max-w-4xl px-4 py-10">
      <Link href="/shop" className="text-sm text-primary">
        ← Continue shopping
      </Link>
      <h1 className="my-5 font-serif text-4xl">
        {cartView ? "Your cart" : "Your wishlist"}
      </h1>
      <div className="grid gap-4">
        {rows.map((p) => (
          <div key={p.id}>
            <ItemCard p={p} list />
            {cartView && (
              <p className="mt-1 text-right text-sm">
                {p.material} · {p.colour} · Quantity:{" "}
                {cart.find((l) => l.productId === p.id)?.quantity}
              </p>
            )}
          </div>
        ))}
      </div>
      <SavedRobotics cartView={cartView} />
      {(cartView ? cart.length : wishlist.length) === 0 ? (
        <p>No items yet.</p>
      ) : (
        cartView &&
        cart.some((l) => unitPrice(l.productId) !== null) && (
          <p className="mt-4 border-t pt-4 text-right font-semibold">
            Subtotal:{" "}
            {price(
              cart.reduce(
                (s, l) => s + (unitPrice(l.productId) ?? 0) * l.quantity,
                0,
              ),
            )}
          </p>
        )
      )}
    </main>
  );
}
