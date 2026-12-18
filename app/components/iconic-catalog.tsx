import type { PublicStore } from "../data/products";
import { ProductCatalog } from "./product-catalog";

export function IconicCatalog({ store }: { store: PublicStore }) {
  const { products, categories } = store;

  return (
    <section
      id="coleccion"
      className="bg-[#fcf9f8] px-5 py-24 md:px-8 lg:px-16"
    >
      <header className="mx-auto max-w-3xl text-center">
        <span className="font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.25em] text-[#785743]">
          Hecho y personalizado en Guayaquil
        </span>
        <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl leading-[1.05] tracking-[-.02em] md:text-5xl">
          Bolsos y accesorios para ti
        </h2>
        <i className="mx-auto mt-5 block h-px w-12 bg-[#5c323a]/40" />
        <p className="mx-auto mt-5 max-w-2xl font-[family-name:var(--font-jakarta)] text-sm leading-6 text-[#6e6b66]">
          Explora nuestras categorías, entra a cada diseño para conocerlo mejor
          y cuéntanos cómo te gustaría personalizarlo.
        </p>
      </header>

      <div className="mx-auto mt-14 max-w-[1440px] space-y-16">
        {categories.map((category) => {
          const categoryProducts = products.filter(
            (product) => product.category === category.folder,
          );

          return (
            <section key={category.folder} aria-labelledby={`category-${category.folder}`}>
              <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[#e7e5e0] pb-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-[family-name:var(--font-jakarta)] text-[9px] uppercase tracking-[.18em] text-[#785743]">
                    Colección ANAHION
                  </span>
                  <h3
                    id={`category-${category.folder}`}
                    className="mt-1 font-[family-name:var(--font-playfair)] text-3xl md:text-4xl"
                  >
                    {category.title}
                  </h3>
                </div>
                <p className="max-w-lg font-[family-name:var(--font-jakarta)] text-xs leading-5 text-[#6e6b66]">
                  {category.description}
                </p>
              </div>
              {categoryProducts.length ? (
                <ProductCatalog products={categoryProducts} />
              ) : (
                <div className={`${category.tone} px-6 py-10 text-center`}>
                  <p className="font-[family-name:var(--font-jakarta)] text-sm text-[#5c323a]">
                    Estamos preparando las fotos de esta colección.
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <p className="mx-auto mt-12 max-w-2xl text-center font-[family-name:var(--font-jakarta)] text-xs leading-5 text-[#6e6b66]">
        ¿Buscas un diseño especial?{" "}
        <a
          href="https://www.instagram.com/anahionec/"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-[#5c323a] underline underline-offset-4"
        >
          Inspírate en Instagram @anahionec
        </a>
        .
      </p>
    </section>
  );
}
