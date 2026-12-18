"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteFooter, SiteHeader } from "../components/home-shell";
import { useCart } from "../components/store";

const field =
  "mt-2 h-12 w-full border border-[#e7e5e0] bg-white px-4 font-[family-name:var(--font-jakarta)] text-sm outline-none transition focus:border-[#5c323a]";

export function CheckoutForm() {
  const { items, remove } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [province, setProvince] = useState("");
  const [delivery, setDelivery] = useState("Por coordinar");

  const message = useMemo(() => {
    const productList = items
      .map((item) => {
        const customization = item.options ? ` — ${item.options}` : "";
        return `• ${item.name} x${item.quantity}${customization}`;
      })
      .join("\n");

    return [
      "Hola ANAHION, quisiera cotizar este pedido:",
      productList,
      `Nombre: ${name || "Por confirmar"}`,
      `WhatsApp: ${phone || "Por confirmar"}`,
      `Ubicación: ${city || "Por confirmar"}, ${province || "Por confirmar"}`,
      `Entrega: ${delivery}`,
      "Por favor, confirmen el precio, el costo de envío y el tiempo de entrega antes de realizar el pago.",
    ].join("\n");
  }, [items, name, phone, city, province, delivery]);
  const whatsapp = `https://wa.me/593985882565?text=${encodeURIComponent(message)}`;

  return (
    <main className="min-h-screen bg-[#fcf9f8] pt-28 text-[#1c1b1b]">
      <SiteHeader />
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 lg:px-16">
        <nav className="font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.16em] text-[#6e6b66]">
          <Link href="/#coleccion" className="hover:text-[#5c323a]">
            Seguir comprando
          </Link>
          <span className="px-2">/</span> Tu bolsa
        </nav>
        <div className="mt-5 grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
          <section>
            <span className="font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.22em] text-[#785743]">
              Tu selección
            </span>
            <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-4xl md:text-5xl">
              Bolsa de compras
            </h1>

            {items.length === 0 ? (
              <div className="mt-8 border border-[#e7e5e0] bg-white p-8 text-center">
                <p className="font-[family-name:var(--font-jakarta)] text-sm text-[#6e6b66]">
                  Tu bolsa está vacía.
                </p>
                <Link
                  href="/#coleccion"
                  className="mt-5 inline-flex bg-[#1b1c1c] px-6 py-3 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.15em] text-white hover:bg-[#5c323a]"
                >
                  Explorar productos
                </Link>
              </div>
            ) : (
              <div className="mt-8 divide-y divide-[#e7e5e0] border-y border-[#e7e5e0] bg-white px-5">
                {items.map((item) => (
                  <article className="flex gap-4 py-5 sm:gap-6" key={item.id}>
                    <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden bg-[#f4f0e8] sm:w-32">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h2 className="font-[family-name:var(--font-playfair)] text-xl">
                        {item.name}
                      </h2>
                      <p className="mt-1 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.12em] text-[#6e6b66]">
                        Cantidad: {item.quantity}
                      </p>
                      {item.options && (
                        <p className="mt-3 font-[family-name:var(--font-jakarta)] text-xs leading-5 text-[#5c5553]">
                          {item.options}
                        </p>
                      )}
                      <p className="mt-3 font-[family-name:var(--font-jakarta)] text-xs font-semibold text-[#5c323a]">
                        Precio por confirmar
                      </p>
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        className="mt-auto w-fit pt-3 font-[family-name:var(--font-jakarta)] text-[10px] text-[#6e6b66] underline underline-offset-4 hover:text-[#5c323a]"
                      >
                        Quitar de la bolsa
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <section className="border border-[#e7e5e0] bg-white p-6 sm:p-8">
              <span className="font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.2em] text-[#785743]">
                Solicitud de cotización
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl">
                Coordina tu pedido
              </h2>
              <p className="mt-3 font-[family-name:var(--font-jakarta)] text-xs leading-5 text-[#6e6b66]">
                Como cada producto puede llevar detalles personalizados, Ana
                confirmará contigo el precio, el envío y la fecha de entrega por
                WhatsApp antes de cobrar.
              </p>

              <div className="mt-7 space-y-5">
                <label className="block font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.12em] text-[#6e6b66]">
                  Tu nombre
                  <input
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className={field}
                    placeholder="Nombre y apellido"
                  />
                </label>
                <label className="block font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.12em] text-[#6e6b66]">
                  WhatsApp
                  <input
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className={field}
                    placeholder="Tu número de contacto"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.12em] text-[#6e6b66]">
                    Ciudad
                    <input
                      autoComplete="address-level2"
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      className={field}
                      placeholder="Ciudad"
                    />
                  </label>
                  <label className="block font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.12em] text-[#6e6b66]">
                    Provincia
                    <input
                      autoComplete="address-level1"
                      value={province}
                      onChange={(event) => setProvince(event.target.value)}
                      className={field}
                      placeholder="Provincia"
                    />
                  </label>
                </div>
                <label className="block font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.12em] text-[#6e6b66]">
                  Forma de entrega
                  <select
                    value={delivery}
                    onChange={(event) => setDelivery(event.target.value)}
                    className={field}
                  >
                    <option>Por coordinar</option>
                    <option>Entrega en Guayaquil</option>
                    <option>Envío a otra ciudad</option>
                  </select>
                </label>
              </div>

              <div className="mt-6 border border-[#5c323a]/15 bg-[#f7e2e8]/50 p-4 font-[family-name:var(--font-jakarta)] text-xs leading-5 text-[#5c323a]">
                El pago se coordina después de confirmar el precio y los detalles
                de tu producto.
              </div>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-disabled={items.length === 0}
                className={`mt-6 flex items-center justify-center bg-[#1b1c1c] px-6 py-4 font-[family-name:var(--font-jakarta)] text-[10px] font-semibold uppercase tracking-[.15em] text-white transition hover:bg-[#5c323a] ${items.length === 0 ? "pointer-events-none opacity-40" : ""}`}
              >
                Enviar pedido por WhatsApp ↗
              </a>
              <p className="mt-3 text-center font-[family-name:var(--font-jakarta)] text-[9px] text-[#6e6b66]">
                No se realizará ningún cobro desde esta página.
              </p>
            </section>
          </aside>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
