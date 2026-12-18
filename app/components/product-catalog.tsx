"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "../data/products";
import { useCart } from "./store";

export function ProductCatalog({ products }: { products: Product[] }) {
  const { add } = useCart();
  const [added, setAdded] = useState<string | null>(null);

  function addToCart(product: Product) {
    add({
      id: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      options: "",
    });
    setAdded(product.slug);
    window.setTimeout(() => setAdded(null), 1800);
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <article className="group min-w-0" key={product.slug}>
            <Link
              href={`/productos/${product.slug}`}
              aria-label={`Ver detalles de ${product.name}`}
              className="relative block aspect-[4/5] overflow-hidden bg-[#f4f0e8]"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                unoptimized={product.image.startsWith("http")}
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 bg-white/90 px-2.5 py-1.5 font-[family-name:var(--font-jakarta)] text-[8px] uppercase tracking-[.12em] text-[#5c323a]">
                {product.categoryTitle}
              </span>
            </Link>
            <div className="pt-3">
              <Link
                href={`/productos/${product.slug}`}
                className="font-[family-name:var(--font-playfair)] text-lg leading-tight text-[#292322] hover:text-[#5c323a] md:text-xl"
              >
                {product.name}
              </Link>
              <p className="mt-1 font-[family-name:var(--font-jakarta)] text-[10px] text-[#6e6b66]">
                {product.price == null ? "Precio por confirmar" : `$${product.price.toFixed(2)}`}
              </p>
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="mt-3 w-full bg-[#1b1c1c] px-3 py-3 font-[family-name:var(--font-jakarta)] text-[9px] font-semibold uppercase tracking-[.13em] text-white transition hover:bg-[#5c323a]"
              >
                {added === product.slug ? "Añadido a la bolsa ✓" : "Añadir a la bolsa"}
              </button>
            </div>
          </article>
        ))}
      </div>
      {added && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 bg-[#5c323a] px-5 py-3 font-[family-name:var(--font-jakarta)] text-xs text-white shadow-xl"
        >
          El producto se añadió a tu bolsa.
        </div>
      )}
    </>
  );
}
