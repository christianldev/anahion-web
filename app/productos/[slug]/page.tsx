import { notFound } from "next/navigation";
import { getProduct, getProducts } from "../../data/products";
import { ProductDetail } from "../tote-bag-aurora-monogram/product-detail";

export function generateStaticParams() { return getProducts().map(product => ({ slug: product.slug })); }

export default async function ProductPage({ params }: PageProps<"/productos/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductDetail product={product}/>;
}
