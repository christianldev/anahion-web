import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getLocalProductSlugs, getProduct } from "../../data/products";
import { ProductDetail } from "../tote-bag-aurora-monogram/product-detail";

export function generateStaticParams() { return getLocalProductSlugs().map((slug) => ({ slug })); }

export default function ProductPage({ params }: PageProps<"/productos/[slug]">) {
  return <Suspense fallback={<main className="min-h-screen bg-white pt-28" />}><ProductRoute params={params} /></Suspense>;
}

async function ProductRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  return <ProductDetail product={product}/>;
}
