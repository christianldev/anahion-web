"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "../../data/products";
import { SiteFooter, SiteHeader } from "../../components/home-shell";
import { useCart } from "../../components/store";

const defaultColors = [
  { name: "Crudo", value: "#e7d9c6" },
  { name: "Rosa", value: "#e89bae" },
  { name: "Negro", value: "#292729" },
  { name: "Azul", value: "#425274" },
];

const defaultPersonalizationOptions = [
  "Sin personalización",
  "Nombre o iniciales",
  "Frase o texto",
  "Imagen o ilustración",
  "Tengo otra idea",
];

const fieldClass =
  "mt-2 h-11 w-full border border-[#d7e0e2] bg-white px-3 font-[family-name:var(--font-jakarta)] text-sm text-[#25414b] outline-none focus:border-[#087081]";

export function ProductDetail({ product }: { product: Product }) {
  const customization = product.customization ?? {};
  const colors = Array.isArray(customization.colors) ? customization.colors as { name: string; value: string }[] : defaultColors;
  const personalizationOptions = Array.isArray(customization.personalizationOptions) ? customization.personalizationOptions as string[] : defaultPersonalizationOptions;
  const areas = Array.isArray(customization.areas) ? customization.areas as string[] : ["Un lado", "Dos lados"];
  const allowCustomSize = customization.allowCustomSize !== false;
  const [color, setColor] = useState("");
  const [customColor, setCustomColor] = useState("");
  const [personalization, setPersonalization] = useState(personalizationOptions[0] ?? "");
  const [area, setArea] = useState(areas[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [requestedSize, setRequestedSize] = useState("");
  const [details, setDetails] = useState("");
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const productColor = color === "Otro" ? customColor.trim() || "Otro (por confirmar)" : color || "Por definir";
  const hasPrintArea = product.category !== "carteras" && areas.length > 0;
  const configuration = [
    `Color: ${productColor}`,
    `Personalización: ${personalization}`,
    ...(hasPrintArea ? [`Área: ${area}`] : []),
    ...(requestedSize.trim() ? [`Medida solicitada: ${requestedSize.trim()}`] : []),
    ...(details.trim() ? [`Detalles: ${details.trim()}`] : []),
  ].join(" · ");

  const whatsapp = useMemo(() => {
    const message = [
      `Hola ANAHION, quisiera consultar ${product.name}.`,
      `Color: ${color === "Otro" ? customColor || "por definir" : color || "por definir"}.`,
      `Personalización: ${personalization}.`,
      ...(hasPrintArea ? [`Área: ${area}.`] : []),
      `Cantidad: ${quantity}.`,
      requestedSize.trim() ? `Medida solicitada: ${requestedSize.trim()}.` : "",
      details.trim() ? `Detalles: ${details.trim()}.` : "",
      "¿Me confirman el precio, disponibilidad y tiempo de entrega?",
    ]
      .filter(Boolean)
      .join(" ");
    return `https://wa.me/593985882565?text=${encodeURIComponent(message)}`;
  }, [area, color, customColor, details, hasPrintArea, personalization, product.name, quantity, requestedSize]);

  function addToCart() {
    const configurationKey = configuration.toLowerCase();
    add({
      id: `${product.slug}-${encodeURIComponent(configurationKey)}`,
      name: product.name,
      price: product.price,
      image: product.image,
      options: configuration,
      quantity,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <main className="min-h-screen bg-white pt-28 text-[#173b4a]">
      <SiteHeader />
      <nav className="mx-auto flex max-w-[1440px] flex-wrap gap-2 px-5 py-6 font-[family-name:var(--font-jakarta)] text-xs text-[#426575] md:px-8 lg:px-16">
        <Link href="/#coleccion" className="hover:underline">
          Productos
        </Link>
        <span>/</span>
        <Link href="/#coleccion" className="hover:underline">
          {product.categoryTitle}
        </Link>
        <span>/</span>
        <b className="text-[#173b4a]">{product.name}</b>
      </nav>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 md:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[620px] overflow-hidden bg-[#f6f3ee]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            unoptimized={product.image.startsWith("http")}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="lg:pt-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-[family-name:var(--font-jakarta)] text-[9px] uppercase tracking-[.18em] text-[#64838d]">
                Código: {product.slug.toUpperCase()}
              </span>
              <h1 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-semibold leading-tight text-[#173b4a] md:text-3xl">
                {product.name}
              </h1>
            </div>
            <span className="shrink-0 rounded-full border border-[#d7e0e2] px-3 py-2 font-[family-name:var(--font-jakarta)] text-[9px] text-[#426575]">
              Info del producto
            </span>
          </div>
          <p className="mt-4 border-b border-[#e6ecee] pb-5 font-[family-name:var(--font-jakarta)] text-sm leading-6 text-[#4e626a]">
            {product.description} Las opciones finales se confirman según el
            material y disponibilidad.
          </p>

          <section className="border-b border-[#e6ecee] py-4" aria-labelledby="color-label">
            <div className="flex items-center justify-between gap-3">
              <h2 id="color-label" className="text-sm font-semibold">1. Color</h2>
              <span className="text-xs text-[#60747c]">{productColor}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              {colors.map((item) => (
                <button
                  type="button"
                  key={item.name}
                  aria-label={`Elegir color ${item.name}`}
                  aria-pressed={color === item.name}
                  onClick={() => setColor(item.name)}
                  className={`grid size-9 place-items-center rounded-full border ${color === item.name ? "border-[#087081] ring-2 ring-[#087081]/20 ring-offset-2" : "border-[#d7e0e2]"}`}
                  title={`${item.name} · sujeto a disponibilidad`}
                >
                  <span className="size-7 rounded-full" style={{ backgroundColor: item.value }} />
                </button>
              ))}
              <button
                type="button"
                aria-pressed={color === "Otro"}
                onClick={() => setColor("Otro")}
                className={`h-9 rounded-full border px-3 text-xs ${color === "Otro" ? "border-[#087081] ring-2 ring-[#087081]/20 ring-offset-2" : "border-[#d7e0e2]"}`}
              >
                Otro
              </button>
            </div>
            {color === "Otro" && (
              <input
                value={customColor}
                onChange={(event) => setCustomColor(event.target.value)}
                className={fieldClass}
                placeholder="Escribe el color que prefieres"
                aria-label="Color personalizado"
              />
            )}
            <p className="mt-2 text-[10px] text-[#71838a]">Colores sujetos a disponibilidad.</p>
          </section>

          <section className="border-b border-[#e6ecee] py-4" aria-labelledby="customization-label">
            <h2 id="customization-label" className="text-sm font-semibold">2. Personalización</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {personalizationOptions.map((option) => (
                <button
                  type="button"
                  key={option}
                  aria-pressed={personalization === option}
                  onClick={() => setPersonalization(option)}
                  className={`min-h-11 border px-3 py-2 text-left text-xs transition ${personalization === option ? "border-[#087081] bg-[#edf7f7] font-semibold text-[#075d69]" : "border-[#d7e0e2] hover:border-[#8eb5bd]"}`}
                >
                  {personalization === option ? "✓ " : ""}{option}
                </button>
              ))}
            </div>
            {hasPrintArea && (
              <div className="mt-5">
                <h3 className="text-xs font-semibold">Área de personalización</h3>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {areas.map((option) => (
                    <button
                      type="button"
                      key={option}
                      aria-pressed={area === option}
                      onClick={() => setArea(option)}
                      className={`h-11 border text-xs font-medium ${area === option ? "border-[#087081] bg-[#edf7f7] text-[#075d69]" : "border-[#d7e0e2]"}`}
                    >
                      {area === option ? "✓ " : ""}{option}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <label className="mt-5 block text-xs font-semibold">
              Detalles del diseño
              <textarea
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                rows={3}
                maxLength={500}
                placeholder="Nombre, frase, tema, imagen o idea. Si tienes una referencia, podrás enviarla por WhatsApp."
                className="mt-2 w-full resize-y border border-[#d7e0e2] bg-white p-3 text-sm font-normal outline-none focus:border-[#087081]"
              />
            </label>
            {allowCustomSize && <label className="mt-4 block text-xs font-semibold">
              Medida deseada (opcional)
              <input
                value={requestedSize}
                onChange={(event) => setRequestedSize(event.target.value)}
                className={fieldClass}
                placeholder="Ej.: 28 × 32 cm"
              />
            </label>}
          </section>

          <section className="border-b border-[#e6ecee] py-4" aria-labelledby="quantity-label">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 id="quantity-label" className="text-sm font-semibold">3. Cantidad</h2>
                <p className="mt-1 text-[10px] text-[#71838a]">{product.price == null ? "El precio se cotiza según cantidad y personalización." : `Precio por unidad: $${product.price.toFixed(2)}.`}</p>
              </div>
              <div className="flex h-10 items-center border border-[#d7e0e2]">
                <button
                  type="button"
                  aria-label="Restar una unidad"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="grid size-10 place-items-center text-lg hover:bg-[#edf7f7]"
                >−</button>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={quantity}
                  onChange={(event) => setQuantity(Math.max(1, Math.floor(Number(event.target.value) || 1)))}
                  aria-label="Cantidad de productos"
                  className="h-full w-16 border-x border-[#d7e0e2] text-center text-sm outline-none"
                />
                <button
                  type="button"
                  aria-label="Sumar una unidad"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="grid size-10 place-items-center text-lg text-[#087081] hover:bg-[#edf7f7]"
                >+</button>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#e6ecee] pt-4 text-sm">
              <span>Subtotal estimado</span>
              <b className="text-[#087081]">{product.price == null ? "Por confirmar" : `$${(product.price * quantity).toFixed(2)}`}</b>
            </div>
            <p className="mt-2 text-[10px] text-[#71838a]">Fecha de entrega: se coordina al confirmar el pedido.</p>
          </section>

          <button
            type="button"
            onClick={addToCart}
            className="mt-5 w-full bg-[#006575] px-6 py-4 font-[family-name:var(--font-jakarta)] text-sm font-semibold text-white shadow-sm transition hover:bg-[#075563]"
          >
            {added ? "Añadido a tu bolsa ✓" : "Añadir personalización a la bolsa"}
          </button>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-3 block text-center font-[family-name:var(--font-jakarta)] text-xs text-[#075d69] underline underline-offset-4"
          >
            Consultar esta configuración por WhatsApp ↗
          </a>
          {added && (
            <p role="status" className="mt-3 text-center text-xs text-[#075d69]">
              {quantity} × {product.name} se añadió con tus opciones seleccionadas.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-20 md:px-8 lg:px-16">
        <details className="border border-[#d7e0e2] bg-white" open>
          <summary className="cursor-pointer px-5 py-4 text-sm font-semibold">Acerca del producto</summary>
          <div className="grid gap-x-10 gap-y-3 border-t border-[#e6ecee] px-5 py-5 text-xs sm:grid-cols-[180px_1fr]">
            <b>Categoría</b><span>{product.categoryTitle}</span>
            <b>Código</b><span>{product.slug.toUpperCase()}</span>
            <b>Color solicitado</b><span>{productColor}</span>
            <b>Personalización</b><span>{personalization}{hasPrintArea ? ` · ${area}` : ""}</span>
            <b>Cantidad</b><span>{quantity}</span>
            <b>Medida solicitada</b><span>{requestedSize || "Estándar / por confirmar"}</span>
            <b>Entrega</b><span>Se coordina con el taller al confirmar disponibilidad.</span>
          </div>
        </details>
      </section>
      <SiteFooter />
    </main>
  );
}
