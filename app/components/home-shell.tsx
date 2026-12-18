import { NavActions } from "./nav-actions";
import type { ReactNode } from "react";

const image = {
  hero: "/bg-banner.jpg",
  bespoke:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuArwkZbAk7ILkGk-xlrkrZlH246d7AHFtg-Y8uYivfF5eK7vB63fi8ithLlGWn37H5wPwcbaTUaj_TeT25KWsjkz3wfCigUfq3c6RKp2g2Jms--n7of5E8sQSJEj9eulpVApvOk6gPHygxm8QDRq_Em7w6kw5bzgy2xQ83ql7FD8cb1ogsapxDU97HhDhy6ShUTyiuMRz61mNO1K10IUQbi_dqt-J8BjWOl3QI2SUA",
  atelier:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCJrBd-M_muQe3JOmQKnBq9vk3BqP7klokH01lqpVfWL9jArF628hCz_efRlv0IOixmJwvvvEFYX3M2djHCDwz3IEd8SDsdjDipi4CQiaH09z7ilpSDRDsLQAecljEW5lgd_wh7OK7NqPiqJSIUyhpXbHtsVRNnkYG5_J-FBUbvSxRvThdF3DMOFyAhU1WgeuxZk-RXtuJkt9dPK7Ss6v4H9-ey8NHMHX4smwXkpS0",
  texture:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC5CV4tISzl8D6MghW-Cd7AcV1eHCF7ZKIgvTjnksPGjiKQ7T_UYv50gTe33vylVLtnjkeqdAfgs5VBfkZfClNJXP5a6UQSoEdEoVSaJAGphVbZSw6N6XsFM2Oinp6FhChTxjFMSEtFrByj1yyEf_Kk8ufElZU2bNuSysXWPlLmEGcV_ebQZd1aF1-980AK8f0Ou7BNliUujp3seHiDoCnP2OOkqqbYNe0IByoja9g",
};

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#fff7fa]/95 backdrop-blur-md">
      <div className="bg-[#5c323a] px-4 py-2 text-center font-[family-name:var(--font-jakarta)] text-[9px] uppercase tracking-[.18em] text-white">
        Colección exclusiva hecha a mano · Envíos a todo Ecuador · Pedidos por
        WhatsApp
      </div>
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-8 lg:px-16">
        <div className="flex items-center gap-10">
          <a href="/" aria-label="ANAHION, inicio" className="flex h-20 items-center">
            <img src="/logo.jpg" alt="ANAHION" className="h-[76px] w-[76px] object-contain" />
          </a>
          <nav className="hidden items-center gap-7 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.13em] text-[#444748] xl:flex">
            <a href="#coleccion">Colección</a>
            <a href="#bespoke">Bespoke & iniciales</a>
            <a href="#proceso">Taller & proceso</a>
            <a href="#sobre-ana">Sobre Anahion</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
        <NavActions />
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="relative flex h-[min(880px,100svh)] min-h-[610px] items-center justify-center overflow-hidden bg-[#312a25]">
      <img
        src={image.hero}
        alt="Manos tejiendo un bolso artesanal"
        className="absolute inset-0 size-full scale-105 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45" />
      <div className="relative z-10 px-5 pt-24 text-center text-white">
        <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.2em] backdrop-blur">
          <i className="size-1.5 rounded-full bg-[#c89f88]" />
          Guayaquil, Ecuador · Edición limitada
        </p>
        <h1 className="mt-5 max-w-4xl font-[family-name:var(--font-playfair)] text-5xl font-light leading-none tracking-[-.035em] md:text-7xl">
          Bolsos Tejidos a Mano
        </h1>
        <p className="mt-3 font-[family-name:var(--font-playfair)] text-xl italic text-[#fed1b8] md:text-2xl">
          desde el taller con amor, textura y devoción artesanal
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="#coleccion"
            className="bg-white px-8 py-4 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.18em] text-black transition hover:bg-[#fed1b8]"
          >
            Descubrir la colección
          </a>
          <a
            href="https://wa.me/593985882565"
            target="_blank"
            rel="noreferrer"
            className="border border-white px-8 py-4 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.18em] transition hover:bg-white hover:text-black"
          >
            ◌ Encargo por WhatsApp
          </a>
        </div>
      </div>
      <a
        href="#coleccion"
        className="absolute bottom-7 z-10 font-[family-name:var(--font-jakarta)] text-[9px] uppercase tracking-[.3em] text-white/80"
      >
        Explorar ↓
      </a>
    </section>
  );
}

export function CraftValues() {
  const values = [
    ["✋", "100% hecho a mano", "Puntada a puntada en nuestro atelier"],
    ["✦", "Bespoke & iniciales", "Monogramas y tag de lino bordado"],
    ["↗", "Envíos seguros", "A todo Ecuador"],
    ["❋", "Algodón 100% puro", "Fibras naturales libres de sintéticos"],
  ];
  return (
    <section className="bg-[#f4f3ef] py-14">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-10 px-5 text-center md:grid-cols-4 md:px-8 lg:px-16">
        {values.map(([icon, title, text]) => (
          <div key={title}>
            <span className="mx-auto grid size-10 place-items-center rounded-full bg-white text-[#785743]">
              {icon}
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-[10px] font-semibold uppercase tracking-[.14em]">
              {title}
            </h2>
            <p className="mt-1 font-[family-name:var(--font-jakarta)] text-[10px] text-[#6e6b66]">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BespokeBanner() {
  return (
    <section
      id="bespoke"
      className="relative my-24 flex h-[620px] items-center justify-center overflow-hidden"
    >
      <img
        src={image.bespoke}
        alt="Bolso artesanal personalizado"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative px-5 text-center text-white">
        <span className="font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.3em] text-[#fed1b8]">
          Atelier privé
        </span>
        <h2 className="mx-auto mt-4 max-w-2xl font-[family-name:var(--font-playfair)] text-4xl leading-tight md:text-5xl">
          Encuentra tu pieza favorita hecha a la medida
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-[family-name:var(--font-jakarta)] text-sm leading-6 text-white/85">
          Diseñamos y tejemos piezas personalizadas bajo encargo: color,
          dimensiones e iniciales pensadas para ti.
        </p>
        <a
          href="https://wa.me/593985882565"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block border border-white px-8 py-4 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.18em]"
        >
          Diseñar mi bolso bespoke
        </a>
      </div>
    </section>
  );
}

export function AtelierStory() {
  return (
    <section id="proceso" className="bg-[#fafaf8] py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 md:px-8 lg:grid-cols-12 lg:px-16">
        <div className="relative lg:col-span-5">
          <img
            src={image.atelier}
            alt="Ana trabajando en su atelier"
            className="aspect-[3/4] w-full object-cover"
          />
          <div className="absolute -bottom-5 -right-3 hidden max-w-52 bg-white p-5 shadow-lg sm:block">
            <span className="font-[family-name:var(--font-jakarta)] text-[9px] uppercase tracking-[.18em] text-[#785743]">
              Paciencia & rigor
            </span>
            <p className="mt-2 font-[family-name:var(--font-jakarta)] text-xs leading-5 text-[#6e6b66]">
              Más de 8 horas de tejido manual por cada silueta.
            </p>
          </div>
        </div>
        <div id="sobre-ana" className="lg:col-span-7 lg:pl-16">
          <span className="font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.2em] text-[#785743]">
            ♡ El manifiesto de Ana
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl leading-tight md:text-5xl">
            Materiales nobles y cuidadosa confección manual
          </h2>
          <p className="mt-6 font-[family-name:var(--font-jakarta)] text-[15px] leading-7 text-[#6e6b66]">
            En un mundo dominado por la aceleración y la producción en masa,
            ANAHION propone una pausa consciente. Cada bolso se confecciona a
            mano en Guayaquil con cordones de algodón peinado seleccionados.
          </p>
          <p className="mt-4 font-[family-name:var(--font-jakarta)] text-sm leading-6 text-[#6e6b66]">
            Personalizamos cada creación con placas monogramadas de lino
            natural, remates en cuero vegano y herrajes de alta durabilidad.
          </p>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-[family-name:var(--font-jakarta)] text-xs">
            <span>✓ Cero desperdicio sintético</span>
            <span>✓ Edición limitada por color</span>
            <span>✓ Envíos puerta a puerta</span>
          </div>
          <a
            href="#coleccion"
            className="mt-8 inline-block bg-black px-8 py-4 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.18em] text-white"
          >
            Conoce nuestro taller →
          </a>
        </div>
      </div>
    </section>
  );
}

export function TextureBanner() {
  return (
    <section className="relative flex h-[420px] items-end overflow-hidden">
      <img
        src={image.texture}
        alt="Detalle del tejido de algodón"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-5 px-5 pb-10 text-white md:flex-row md:items-end md:px-8 lg:px-16">
        <div>
          <span className="font-[family-name:var(--font-jakarta)] text-[9px] uppercase tracking-[.25em] text-[#ffdbc8]">
            Sensorialidad & peso
          </span>
          <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl">
            La belleza tangible del cordón peinado de puro algodón
          </h3>
        </div>
        <a
          href="#coleccion"
          className="border-b border-white pb-1 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.18em]"
        >
          Explorar catálogo ↗
        </a>
      </div>
    </section>
  );
}

export function AppFooter() {
  const social = (
    <>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-4 fill-none stroke-current stroke-[1.8]"
      >
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.4"
          cy="6.7"
          r=".8"
          className="fill-current stroke-none"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-4 fill-current"
      >
        <path d="M15.6 3.2c.7 1.7 1.8 2.7 3.7 2.8v3.1c-1.1 0-2.1-.3-3-.8v6.5c0 4-4.4 6.3-7.6 4.1-3.2-2.2-2.1-7.2 1.8-7.8.4-.1.8-.1 1.2 0v3.1c-1.1-.3-2 .4-2.1 1.3-.1 1 .8 1.7 1.7 1.4.8-.2 1.2-.9 1.2-1.8V3.2h3.1Z" />
      </svg>
    </>
  );
  return (
    <footer className="border-t-2 border-[#5c323a] bg-[#fff7fa]/95 px-5 pt-14 md:px-8 lg:px-16">
      <div className="mx-auto flex min-h-[245px] max-w-[760px] flex-col items-center justify-between pb-5 text-[#5b5b5b]">
        <div className="flex gap-3">
          <a
            href="https://instagram.com/anahion.ec"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="transition hover:text-black"
          >
            {social.props.children?.[0]}
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="transition hover:text-black"
          >
            {social.props.children?.[1]}
          </a>
        </div>
        <a href="/" aria-label="ANAHION, inicio" className="flex h-24 items-center">
          <img src="/logo.jpg" alt="ANAHION" className="h-24 w-24 object-contain" />
        </a>
        <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-[#e5e5e5] pt-4 font-[family-name:var(--font-jakarta)] text-[9px] text-[#757575] md:flex-row">
          <span>© 2026 by Anahion, Hecho a mano en Ecuador</span>
          <a href="#contacto" className="hover:text-black">
            Términos, envíos y devoluciones
          </a>
          <div className="flex gap-3">
            <a
              href="https://instagram.com/anahion.ec"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              {social.props.children?.[0]}
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              {social.props.children?.[1]}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function ContactAndFooter() {
  return (
    <>
      <section id="contacto" className="bg-[#f6f3f2] py-20">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-8 bg-white p-8 text-center shadow-sm md:flex-row md:p-12 md:text-left">
          <div>
            <span className="font-[family-name:var(--font-jakarta)] text-[9px] uppercase tracking-[.18em] text-[#785743]">
              ● Atención personalizada en línea
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl">
              ¿Deseas encargar un bolso para un regalo o evento especial?
            </h2>
            <p className="mt-2 max-w-xl font-[family-name:var(--font-jakarta)] text-sm leading-6 text-[#6e6b66]">
              Escríbenos para coordinar colores, fecha de entrega y el bordado
              de tus iniciales.
            </p>
          </div>
          <a
            href="https://wa.me/593985882565"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 bg-black px-7 py-4 font-[family-name:var(--font-jakarta)] text-[10px] uppercase tracking-[.16em] text-white"
          >
            Escribir al WhatsApp (+593)
          </a>
        </div>
      </section>
      <AppFooter />
    </>
  );
}

export function SiteFooter({ children }: { children?: ReactNode }) {
  return (
    <>
      {children}
      <AppFooter />
    </>
  );
}
