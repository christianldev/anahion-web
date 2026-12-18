import { readdirSync } from "node:fs";
import path from "node:path";
import Image from "next/image";

const categoryDefinitions = [
  {
    folder: "carteras",
    title: "Carteras tejidas",
    description:
      "Carteras hechas a mano, con texturas y colores que convierten cada pieza en algo especial.",
    mark: "Tejido artesanal",
    tone: "bg-[#f7e2e8]",
  },
  {
    folder: "cartucheras",
    title: "Cartucheras",
    description:
      "Piezas personalizadas para organizar tus esenciales o hacer un regalo con un diseño propio.",
    mark: "A tu estilo",
    tone: "bg-[#f4f0e8]",
  },
  {
    folder: "cosmetiquera",
    title: "Cosmetiqueras",
    description:
      "Un espacio práctico para tus productos favoritos, con diseños personalizados.",
    mark: "Pequeña y personal",
    tone: "bg-[#eee8f4]",
  },
  {
    folder: "totebags",
    title: "Tote bags personalizadas",
    description:
      "Bolsos de lona con frases, ilustraciones y diseños para regalar o llevar todos los días.",
    mark: "Tu diseño, en lona",
    tone: "bg-[#f8e8df]",
  },
];

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function getCategoryImages(folder: string) {
  const directory = path.join(process.cwd(), "public", folder);

  try {
    return readdirSync(directory, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isFile() &&
          imageExtensions.has(path.extname(entry.name).toLowerCase()),
      )
      .map((entry) => `/${folder}/${encodeURIComponent(entry.name)}`)
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}

function inquiryLink(title: string) {
  const message = encodeURIComponent(
    `Hola ANAHION, vi la categoría ${title} en su página. ¿Me comparten modelos y precios disponibles?`,
  );
  return `https://wa.me/593985882565?text=${message}`;
}

export function IconicCatalog() {
  const categories = categoryDefinitions.map((category) => ({
    ...category,
    images: getCategoryImages(category.folder),
  }));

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
          Explora las categorías de ANAHION. Cada pieza se prepara con cuidado y
          puedes escribirnos para consultar diseños y disponibilidad.
        </p>
      </header>

      <div className="mx-auto mt-12 grid max-w-[1320px] gap-6 sm:grid-cols-2">
        {categories.map((category) => (
          <article
            className="overflow-hidden bg-white shadow-sm"
            key={category.folder}
          >
            {category.images.length > 0 ? (
              <div
                className="grid aspect-[16/9] gap-1 overflow-hidden bg-[#f4f0e8]"
                style={{
                  gridTemplateColumns: `repeat(${Math.min(category.images.length, 3)}, minmax(0, 1fr))`,
                }}
              >
                {category.images.map((image, index) => (
                  <div className="relative min-h-0" key={image}>
                    <Image
                      src={image}
                      alt={`${category.title}, foto ${index + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div
                className={`${category.tone} grid aspect-[16/9] place-items-center`}
                aria-label={`Fotos de ${category.title} próximamente`}
              >
                <div className="text-center text-[#5c323a]">
                  <span className="font-[family-name:var(--font-playfair)] text-5xl opacity-40">
                    A
                  </span>
                  <p className="mt-2 font-[family-name:var(--font-jakarta)] text-[9px] uppercase tracking-[.18em] opacity-75">
                    Fotos próximamente
                  </p>
                </div>
              </div>
            )}

            <div className="p-6 md:p-8">
              <span className="font-[family-name:var(--font-jakarta)] text-[9px] uppercase tracking-[.16em] text-[#785743]">
                {category.mark}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-[#292322]">
                {category.title}
              </h3>
              <p className="mt-3 font-[family-name:var(--font-jakarta)] text-sm leading-6 text-[#6e6b66]">
                {category.description}
              </p>
              <a
                href={inquiryLink(category.title)}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 border-b border-[#5c323a]/50 pb-1 font-[family-name:var(--font-jakarta)] text-[10px] font-semibold uppercase tracking-[.15em] text-[#5c323a] transition hover:border-[#5c323a]"
              >
                Consultar por WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-2xl text-center font-[family-name:var(--font-jakarta)] text-xs leading-5 text-[#6e6b66]">
        Descubre más diseños en{" "}
        <a
          href="https://www.instagram.com/anahionec/"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-[#5c323a] underline underline-offset-4"
        >
          Instagram @anahionec
        </a>
        .
      </p>
    </section>
  );
}
