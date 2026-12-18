import { readdirSync } from "node:fs";
import path from "node:path";

export type ProductCategory = {
  folder: string;
  title: string;
  productLabel: string;
  description: string;
  tone: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  categoryTitle: string;
  description: string;
  image: string;
  price: null;
};

export const productCategories: ProductCategory[] = [
  {
    folder: "carteras",
    title: "Carteras tejidas",
    productLabel: "Cartera",
    description:
      "Carteras hechas a mano, con texturas y colores que convierten cada pieza en algo especial.",
    tone: "bg-[#f7e2e8]",
  },
  {
    folder: "cartucheras",
    title: "Cartucheras",
    productLabel: "Cartuchera",
    description:
      "Piezas personalizadas para organizar tus esenciales o hacer un regalo con un diseño propio.",
    tone: "bg-[#f4f0e8]",
  },
  {
    folder: "cosmetiquera",
    title: "Cosmetiqueras",
    productLabel: "Cosmetiquera",
    description:
      "Un espacio práctico para tus productos favoritos, con diseños personalizados.",
    tone: "bg-[#eee8f4]",
  },
  {
    folder: "totebags",
    title: "Tote bags personalizadas",
    productLabel: "Tote bag",
    description:
      "Bolsos de lona con frases, ilustraciones y diseños para regalar o llevar todos los días.",
    tone: "bg-[#f8e8df]",
  },
];

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function titleFromFilename(filename: string, category: ProductCategory) {
  const base = path.basename(filename, path.extname(filename));
  const suffix = base.replace(new RegExp(`^${category.folder}[_ -]*`, "i"), "");
  const detail = suffix.replace(/[_-]+/g, " ").trim();
  return detail
    ? `${category.productLabel} ${detail}`
    : `${category.productLabel} ${base}`;
}

export function getProducts(): Product[] {
  return productCategories.flatMap((category) => {
    const directory = path.join(process.cwd(), "public", category.folder);

    try {
      return readdirSync(directory, { withFileTypes: true })
        .filter(
          (entry) =>
            entry.isFile() &&
            imageExtensions.has(path.extname(entry.name).toLowerCase()),
        )
        .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
        .map((entry) => ({
          slug: `${category.folder}-${slugify(path.basename(entry.name, path.extname(entry.name)))}`,
          name: titleFromFilename(entry.name, category),
          category: category.folder,
          categoryTitle: category.title,
          description: category.description,
          image: `/${category.folder}/${encodeURIComponent(entry.name)}`,
          price: null,
        }));
    } catch {
      return [];
    }
  });
}

export function getProduct(slug: string) {
  return getProducts().find((product) => product.slug === slug);
}
