"use client";

import { useCart } from "./store";

export function NavActions() {
  const { count } = useCart();

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <a
        href="/#coleccion"
        aria-label="Explorar productos"
        className="grid size-9 place-items-center rounded-full text-lg hover:bg-[#f0eded]"
      >
        ⌕
      </a>
      <a
        href="/checkout"
        aria-label={`Carrito con ${count} productos`}
        className="relative grid size-10 place-items-center rounded-full hover:bg-[#f0eded]"
      >
        <span aria-hidden="true">▢</span>
        {count > 0 && (
          <span className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-[#5c323a] text-[8px] text-white">
            {count}
          </span>
        )}
      </a>
      <a
        href="https://wa.me/593985882565"
        target="_blank"
        rel="noreferrer"
        className="hidden rounded-full bg-[#1b1c1c] px-5 py-2 text-[10px] text-white sm:block"
      >
        WhatsApp<br />
        0985882565
      </a>
    </div>
  );
}
