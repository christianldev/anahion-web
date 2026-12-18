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
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[18px]"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        >
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m16 16 4.2 4.2" />
        </svg>
      </a>
      <a
        href="/checkout"
        aria-label={`Carrito con ${count} productos`}
        className="relative grid size-10 place-items-center rounded-full hover:bg-[#f0eded]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[19px]"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
        >
          <path d="M5.5 8.5h13l1 11.5h-15z" />
          <path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3" />
        </svg>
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
