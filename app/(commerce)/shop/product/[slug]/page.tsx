import { robotics } from "@/lib/robotics";
import { ConceptDetails } from "@/components/robotics/market";
import { notFound } from "next/navigation";
import { catalog } from "@/lib/shop";
import { ProductDetails } from "@/components/product/details";

type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return [...catalog, ...robotics].map(({ slug }) => ({ slug }));
}
async function resolveProduct({ params }: Params) {
  const { slug } = await params;
  return catalog.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Params) {
  const { slug } = await props.params;
  const concept = robotics.find((p) => p.slug === slug);
  if (concept)
    return {
      title: `${concept.name.en}${concept.isSample ? " — Sample concept" : ""} | RD NORDFAB`,
      description: concept.description.en,
    };
  const p = await resolveProduct(props);
  return {
    title: `${p.name.en} | RD NORDFAB`,
    description: `Explore ${p.name.en}, a ${p.material} ${p.type.toLowerCase()} from the RD NORDFAB collection. ${p.priceSek} SEK.`,
  };
}
export default async function Page(props: Params) {
  const { slug } = await props.params;
  const concept = robotics.find((p) => p.slug === slug);
  if (concept) return <ConceptDetails p={concept} />;
  const product = await resolveProduct(props);
  return <ProductDetails key={product.id} p={product} />;
}
