import { readdirSync } from "node:fs";
import path from "node:path";

export type ProductCategory = { folder: string; title: string; productLabel: string; description: string; tone: string; id?: string };
export type Product = { id?: string; slug: string; name: string; category: string; categoryTitle: string; description: string; image: string; images?: string[]; price: number | null; stock?: number | null; customization?: Record<string, unknown>; sku?: string | null };
export type PublicStore = { categories: ProductCategory[]; products: Product[]; content: Record<string, string> };

export const productCategories: ProductCategory[] = [
  { folder: "carteras", title: "Carteras tejidas", productLabel: "Cartera", description: "Carteras hechas a mano, con texturas y colores que convierten cada pieza en algo especial.", tone: "bg-[#f7e2e8]" },
  { folder: "cartucheras", title: "Cartucheras", productLabel: "Cartuchera", description: "Piezas personalizadas para organizar tus esenciales o hacer un regalo con un diseño propio.", tone: "bg-[#f4f0e8]" },
  { folder: "cosmetiquera", title: "Cosmetiqueras", productLabel: "Cosmetiquera", description: "Un espacio práctico para tus productos favoritos, con diseños personalizados.", tone: "bg-[#eee8f4]" },
  { folder: "totebags", title: "Tote bags personalizadas", productLabel: "Tote bag", description: "Bolsos de lona con frases, ilustraciones y diseños para regalar o llevar todos los días.", tone: "bg-[#f8e8df]" },
];

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const apiUrl = (process.env.ANAHION_API_URL || "http://localhost:4000/api/v1").replace(/\/$/, "");
const apiOrigin = apiUrl.replace(/\/api\/v\d+$/, "");
function slugify(value: string) { return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function titleFromFilename(filename: string, category: ProductCategory) {
  const base = path.basename(filename, path.extname(filename));
  const suffix = base.replace(new RegExp(`^${category.folder}[_ -]*`, "i"), "").replace(/[_-]+/g, " ").trim();
  return `${category.productLabel} ${suffix || base}`;
}
function imageUrl(url: string) { return url.startsWith("/uploads/") ? `${apiOrigin}${url}` : url; }

export function getLocalProducts(): Product[] {
  return productCategories.flatMap((category) => {
    try {
      const directory = path.join(process.cwd(), "public", category.folder);
      return readdirSync(directory, { withFileTypes: true }).filter((entry) => entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase())).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })).map((entry) => ({
        slug: `${category.folder}-${slugify(path.basename(entry.name, path.extname(entry.name)))}`, name: titleFromFilename(entry.name, category), category: category.folder, categoryTitle: category.title, description: category.description, image: `/${category.folder}/${encodeURIComponent(entry.name)}`, price: null,
      }));
    } catch { return []; }
  });
}

function normalizeStore(data: any): PublicStore {
  const categories: ProductCategory[] = (data.categories ?? []).map((category: any) => {
    const fallback = productCategories.find((item) => item.folder === category.slug);
    return { id: category.id, folder: category.slug, title: category.name, productLabel: fallback?.productLabel ?? category.name.replace(/s$/, ""), description: category.description ?? "", tone: fallback?.tone ?? "bg-[#f4f0e8]" };
  });
  const products: Product[] = (data.products ?? []).map((product: any) => {
    const category = categories.find((item) => item.id === product.categoryId || item.folder === product.category?.slug);
    const firstImage = product.images?.[0] ?? "";
    return { id: product.id, slug: product.slug, name: product.name, category: category?.folder ?? "", categoryTitle: category?.title ?? "Colección", description: product.description ?? "", image: imageUrl(firstImage), images: product.images?.map(imageUrl) ?? [], price: product.price == null ? null : Number(product.price), stock: product.stock, customization: product.customization ?? {}, sku: product.sku };
  });
  return { categories: categories.length ? categories : productCategories, products, content: data.content ?? {} };
}

export async function getPublicStore(): Promise<PublicStore> {
  try {
    const response = await fetch(`${apiUrl}/public/store`, { cache: "no-store", signal: AbortSignal.timeout(1800) });
    if (response.ok) return normalizeStore(await response.json());
  } catch { /* The local image catalogue stays available while the API is offline. */ }
  return { categories: productCategories, products: getLocalProducts(), content: {} };
}

export async function getProducts(): Promise<Product[]> { return (await getPublicStore()).products; }
export async function getProduct(slug: string): Promise<Product | undefined> {
  try {
    const response = await fetch(`${apiUrl}/public/products/${encodeURIComponent(slug)}`, { cache: "no-store", signal: AbortSignal.timeout(1800) });
    if (response.ok) {
      const product = await response.json();
      const category = product.category;
      return { id: product.id, slug: product.slug, name: product.name, category: category?.slug ?? "", categoryTitle: category?.name ?? "Colección", description: product.description ?? "", image: imageUrl(product.images?.[0] ?? ""), images: product.images?.map(imageUrl) ?? [], price: product.price == null ? null : Number(product.price), stock: product.stock, customization: product.customization ?? {}, sku: product.sku };
    }
    if (response.status !== 404) return getLocalProducts().find((product) => product.slug === slug);
    return undefined;
  } catch { return getLocalProducts().find((product) => product.slug === slug); }
}

export function getLocalProductSlugs() { return getLocalProducts().map((product) => product.slug); }
