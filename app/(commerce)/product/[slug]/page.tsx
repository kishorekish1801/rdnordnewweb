import { permanentRedirect, notFound } from "next/navigation";
import { catalog } from "@/lib/shop";
import { robotics } from "@/lib/robotics";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (![...catalog, ...robotics].some((p) => p.slug === slug)) notFound();
  permanentRedirect("/shop/product/" + slug);
}
